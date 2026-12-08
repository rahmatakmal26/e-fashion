export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount)
  return 'Rp' + rounded.toLocaleString('id-ID')
}

export function calcDiscountPercent(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) return 0
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

export function formatSoldCount(count: number, lang: 'id' | 'en' = 'id'): string {
  if (count >= 1000) {
    if (lang === 'en') {
      const k = (count / 1000).toFixed(1)
      return `${k.endsWith('.0') ? k.slice(0, -2) : k}k`
    }
    const k = (count / 1000).toFixed(1).replace('.', ',')
    return `${k.endsWith(',0') ? k.slice(0, -2) : k}rb`
  }
  return count.toString()
}

export function buildCartItemKey(
  productId: string,
  selectedVariants: Record<string, string>
): string {
  const entries = Object.entries(selectedVariants)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}:${v}`)
    .join('|')
  return `${productId}__${entries}`
}
