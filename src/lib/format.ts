export const currencies = {
  USD: { symbol: "US$", label: "Dólar estadounidense" },
  PYG: { symbol: "₲", label: "Guaraní paraguayo" },
  BRL: { symbol: "R$", label: "Real brasileño" },
  ARS: { symbol: "$", label: "Peso argentino" },
} as const

export type CurrencyCode = keyof typeof currencies

export function getCurrencySymbol(code: string): string {
  return currencies[code as CurrencyCode]?.symbol || "US$"
}

export function formatPrice(price: number, currencyCode: string): string {
  const symbol = getCurrencySymbol(currencyCode)
  const val = Math.round(price)
  // Guaraníes no usan decimales
  if (currencyCode === "PYG") {
    return `${symbol} ${val.toLocaleString("es-PY")}`
  }
  if (currencyCode === "BRL") {
    return `${symbol} ${val.toLocaleString("pt-BR")}`
  }
  if (currencyCode === "ARS") {
    return `${symbol} ${val.toLocaleString("es-AR")}`
  }
  return `${symbol} ${val.toLocaleString("en-US")}`
}

export function parseNumberInput(value: string): number {
  // Remove everything except digits and at most one dot
  const cleaned = value.replace(/[^0-9.]/g, "").replace(/\.(?=.*\.)/g, "")
  return parseFloat(cleaned) || 0
}
