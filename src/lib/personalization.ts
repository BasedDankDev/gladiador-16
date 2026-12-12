// "Personalízala": nombre y número en la espalda.
import { LAUNCH_VERSIONS } from "@/data/launch";

export const PERSONALIZATION_FEE = 5000; // ₡ por camiseta
export const PERSONALIZATION_MAX_LETTERS = 12;
export const PERSONALIZATION_EXTRA_DAYS = "[X]"; // TODO: días hábiles extra de entrega

const PERSONALIZABLE_SLUGS = new Set(LAUNCH_VERSIONS.map((v) => v.slug));

export function isPersonalizable(slug: string | null | undefined) {
  return !!slug && PERSONALIZABLE_SLUGS.has(slug);
}

/** Mayúsculas, solo letras (con tildes/Ñ), espacios, punto, guion y apóstrofo; máx. 12 letras. */
export function normalizeName(raw: string) {
  let out = "";
  let letters = 0;
  for (const ch of raw.toUpperCase().replace(/\s+/g, " ").trimStart()) {
    if (/\p{L}/u.test(ch)) {
      if (letters >= PERSONALIZATION_MAX_LETTERS) break;
      letters++;
      out += ch;
    } else if (/[ .'\-]/.test(ch)) {
      out += ch;
    }
  }
  return out;
}

export function countLetters(name: string) {
  return (name.match(/\p{L}/gu) || []).length;
}

/** 0 a 99, se guarda como texto ("7", "07" y "00" son válidos). */
export function normalizeNumber(raw: string) {
  return raw.replace(/\D/g, "").slice(0, 2);
}

/** Valida lo que llega del cliente. Devuelve null si no hay personalización, o lanza error si es inválida. */
export function parsePersonalization(name: unknown, number: unknown) {
  const hasName = typeof name === "string" && name.trim() !== "";
  const hasNumber = typeof number === "string" && number.trim() !== "";
  if (!hasName && !hasNumber) return null;
  if (!hasName || !hasNumber) throw new Error("Personalización incompleta");
  const n = normalizeName(name as string).trim();
  const num = normalizeNumber(number as string);
  if (n !== (name as string).trim() || countLetters(n) === 0 || num !== number || num === "") {
    throw new Error("Personalización inválida");
  }
  return { customName: n, customNumber: num };
}

export function formatPersonalization(name?: string | null, number?: string | null) {
  if (!name || !number) return "";
  return `${name} #${number}`;
}
