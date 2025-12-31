export const simulatePrice = (price) => {
  const changePercent = (Math.random() * 2 - 1) * 0.5; // ±0.5%
  const newPrice = price + (price * changePercent) / 100;
  return Number(newPrice.toFixed(4));
};