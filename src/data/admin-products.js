import 'server-only';

const privateCosts = {
  SP01: { costPrice: 7000, extraCost: 1024 },
  SP02: { costPrice: 5333, extraCost: 876 },
  SP03: { costPrice: 7973, extraCost: 1036 },
  SP04: { costPrice: 8250, extraCost: 1039 },
};

export function getAdminProducts(products) {
  return (products || []).map((product) => {
    const costs = privateCosts[product.code] || {
      costPrice: product.costPrice || Math.round((product.price || 15000) * 0.45),
      extraCost: product.extraCost || 1000,
    };
    const totalCost = (costs.costPrice || 0) + (costs.extraCost || 0);
    const expectedProfit = (product.price || 0) - totalCost;
    return {
      ...product,
      ...costs,
      totalCost,
      expectedProfit,
      profitMargin: product.price > 0 ? (expectedProfit / product.price) * 100 : 0,
    };
  });
}
