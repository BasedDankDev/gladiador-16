import type { Metadata } from "next";
import { Inter, Permanent_Marker } from "next/font/google";
import "./globals.css";
import SessionProvider from "@/context/SessionProvider";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppBubble from "@/components/WhatsAppBubble";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

// Letra "a mano" del lanzamiento Locos por Vos
const marker = Permanent_Marker({
  variable: "--font-marker",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Gladiador 16 | Camisetas de colección",
  description: "Camisetas de colección — cada pieza, una galería. Envíos a todo Costa Rica.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${marker.variable} antialiased`}>
      <body className="min-h-screen bg-black text-white font-sans">
        <SessionProvider>
          <CartProvider>
            {children}
            <CartDrawer />
            <WhatsAppBubble />
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
