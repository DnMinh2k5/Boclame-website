// Calculate order financials for the admin dashboard from stored order lines.
export function calculateOrderFinancials(order, products = []) {
  let totalRevenue = 0;
  let totalCostPrice = 0;
  let totalExtraCost = 0;
  let totalCombinedCost = 0;
  let totalBoxes = 0;

  const itemDetails = (order.items || []).map((item) => {
    const rawId = item.productId || (typeof item.id === 'string' && item.id.includes('-') ? item.id.split('-')[0] : item.id);
    const pId = Number(rawId);
    const master = products.find((product) => product.id === pId || product.id === item.id || product.code === item.code) || {
      costPrice: 0,
      extraCost: 0,
      totalCost: 0,
      price: item.price || 0,
      unit: 'Hộp',
    };
    const quantity = item.quantity || 1;
    const unitsPerPack = item.unitsPerPack || 1;
    const totalUnits = Number(item.unitsDeducted || (quantity * unitsPerPack));
    const price = item.price || master.price || 0;
    const itemRevenue = quantity * price;
    const itemCostPrice = totalUnits * master.costPrice;
    const itemExtraCost = totalUnits * master.extraCost;
    const itemTotalCost = totalUnits * master.totalCost;
    const itemProfit = itemRevenue - itemTotalCost;

    totalRevenue += itemRevenue;
    totalCostPrice += itemCostPrice;
    totalExtraCost += itemExtraCost;
    totalCombinedCost += itemTotalCost;
    totalBoxes += totalUnits;

    return {
      ...item,
      unitsPerPack,
      totalUnits,
      code: master.code || item.code,
      unit: master.unit || 'Hộp',
      price,
      costPrice: master.costPrice,
      extraCost: master.extraCost,
      totalCost: master.totalCost,
      itemRevenue,
      itemCostPrice,
      itemExtraCost,
      itemTotalCost,
      itemProfit,
      itemMargin: itemRevenue > 0 ? (itemProfit / itemRevenue) * 100 : 0,
    };
  });

  const totalProfit = totalRevenue - totalCombinedCost;
  return {
    ...order,
    totalBoxes,
    totalRevenue,
    totalCostPrice,
    totalExtraCost,
    totalCombinedCost,
    totalProfit,
    overallMargin: totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0,
    itemDetails,
  };
}
