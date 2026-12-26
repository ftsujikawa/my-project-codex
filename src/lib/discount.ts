export function applyDiscount(price: number, code: string): number {
  if (!code) return price;
  if (code === 'WELCOME10') return Math.floor(price * 0.9);
  if (code === 'SAVE20') return Math.floor(price * 0.8);
  if (code.startsWith('FLASH')) return Math.max(price - 1000, 0);
  return price;
}
