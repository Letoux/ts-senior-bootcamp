// 15 — Best Time to Buy and Sell Stock : solution type.
export function maxProfit(prices: number[]): number {
  let cheapest = Infinity;
  let best = 0;
  for (const price of prices) {
    best = Math.max(best, price - cheapest);
    cheapest = Math.min(cheapest, price);
  }
  return best;
}
