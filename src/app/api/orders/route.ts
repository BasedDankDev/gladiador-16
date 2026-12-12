import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { sendOrderConfirmationEmail } from "@/lib/email";
import { isPersonalizable, parsePersonalization, PERSONALIZATION_FEE } from "@/lib/personalization";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Debés iniciar sesión" }, { status: 401 });
    }

    const body = await req.json();
    const { items, shippingName, shippingPhone, shippingAddress } = body;

    if (!items?.length || !shippingName || !shippingPhone || !shippingAddress) {
      return NextResponse.json({ error: "Datos incompletos" }, { status: 400 });
    }

    // Calculate total from DB prices (don't trust client)
    const productIds = items.map((i: { productId: string }) => i.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    let total = 0;
    type IncomingItem = {
      productId: string;
      quantity: number;
      size?: string;
      color?: string;
      customName?: unknown;
      customNumber?: unknown;
    };
    let orderItems;
    try {
      orderItems = items.map((item: IncomingItem) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) throw new Error("Producto no encontrado");
        const quantity = Math.floor(Number(item.quantity));
        if (!Number.isFinite(quantity) || quantity < 1) throw new Error("Cantidad inválida");
        const custom = parsePersonalization(item.customName, item.customNumber);
        if (custom && !isPersonalizable(product.slug)) throw new Error("Este producto no se puede personalizar");
        // Precio unitario desde la base de datos (+ recargo de personalización)
        const unitPrice = product.price + (custom ? PERSONALIZATION_FEE : 0);
        total += unitPrice * quantity;
        return {
          productId: item.productId,
          quantity,
          price: unitPrice,
          size: item.size || null,
          color: item.color || null,
          customName: custom?.customName ?? null,
          customNumber: custom?.customNumber ?? null,
        };
      });
    } catch (e) {
      return NextResponse.json({ error: (e as Error).message }, { status: 400 });
    }

    const SHIPPING_COST = 1950;
    const FREE_SHIPPING_THRESHOLD = 25000;
    const shippingCost = total >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;

    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        total: total + shippingCost,
        shippingName,
        shippingLastName: body.shippingLastName || "",
        shippingPhone,
        shippingEmail: body.shippingEmail || "",
        shippingAddress,
        shippingAddress2: body.shippingAddress2 || null,
        shippingCity: body.shippingCity || null,
        shippingProvince: body.shippingProvince || null,
        shippingMethod: body.shippingMethod || "envio",
        shippingCost,
        notes: body.notes || null,
        items: { create: orderItems },
      },
      include: { items: { include: { product: true } } },
    });

    // Send confirmation email (don't block the response)
    const customerEmail = body.shippingEmail || session.user.email;
    if (customerEmail) {
      sendOrderConfirmationEmail({
        orderId: order.id,
        customerName: `${shippingName} ${body.shippingLastName || ""}`.trim(),
        customerEmail,
        items: order.items.map((i) => ({
          name: i.product.name,
          quantity: i.quantity,
          price: i.price,
          size: i.size,
          customName: i.customName,
          customNumber: i.customNumber,
        })),
        subtotal: total,
        shippingCost,
        total: total + shippingCost,
        shippingMethod: body.shippingMethod || "envio",
        shippingAddress,
        shippingCity: body.shippingCity || null,
        shippingProvince: body.shippingProvince || null,
        shippingPhone,
      }).catch(console.error);
    }

    return NextResponse.json(order);
  } catch {
    return NextResponse.json({ error: "Error al crear la orden" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const orders = await prisma.order.findMany({
      where: { userId: session.user.id },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(orders);
  } catch {
    return NextResponse.json({ error: "Error al obtener ordenes" }, { status: 500 });
  }
}
