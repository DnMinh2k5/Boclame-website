import 'server-only';

const privateCosts = {
  SP01: { costPrice: 7000, extraCost: 1024 },
  SP02: { costPrice: 5333, extraCost: 876 },
  SP03: { costPrice: 7973, extraCost: 1036 },
  SP04: { costPrice: 8250, extraCost: 1039 },
};

export function getAdminProducts(products) {
  return products.map((product) => {
    const costs = privateCosts[product.code];
    const totalCost = costs.costPrice + costs.extraCost;
    const expectedProfit = product.price - totalCost;
    return {
      ...product,
      ...costs,
      totalCost,
      expectedProfit,
      profitMargin: (expectedProfit / product.price) * 100,
    };
  });
}
