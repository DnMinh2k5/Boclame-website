import 'server-only';

// Bảng định mức chi phí và giá bán chuẩn
export const defaultCosts = {
  // Capybara: Nhập 1 set 150k -> 6.250đ/hộp, CP 300đ -> Giá vốn 6.550đ, Đề xuất 11k, Giá bán 15k, Lãi 8.450đ (56%)
  SP01: {
    setCost: 150000,
    costPrice: 6250,
    extraCost: 300,
    suggestedPrice: 11000,
    price: 15000,
    supplier: 'Xưởng ArtToy Mini Quảng Châu – Kho Hà Nội',
    supplierContact: 'Zalo NCC: 0968.221.xxx (Lô nguyên seal)',
    leadTime: '2–3 ngày nhập kho',
  },
  // Brainrot: Nhập 1 set 108k -> 4.500đ/hộp, CP 300đ -> Giá vốn 4.800đ, Đề xuất 8k, Giá bán 9k, Lãi 4.200đ (47%)
  SP03: {
    setCost: 108000,
    costPrice: 4500,
    extraCost: 300,
    suggestedPrice: 8000,
    price: 9000,
    supplier: 'Tổng kho Đồ Chơi Sỉ Miền Bắc (Long Biên)',
    supplierContact: 'Hotline NCC: 0984.512.xxx',
    leadTime: 'Trong ngày (Hà Nội)',
  },
  // Thần Tài: Nhập 1 set 198k -> 8.250đ/hộp, CP 300đ -> Giá vốn 8.550đ, Đề xuất 15k, Giá bán 20k, Lãi 11.450đ (57%)
  SP04: {
    setCost: 198000,
    costPrice: 8250,
    extraCost: 300,
    suggestedPrice: 15000,
    price: 20000,
    supplier: 'Xưởng Resin Ánh Kim Phước Lộc',
    supplierContact: 'Zalo NCC: 0971.884.xxx',
    leadTime: '3–5 ngày nhập lô mới',
  },
};

export function getAdminProducts(products) {
  return (products || []).map((product) => {
    const fallback = defaultCosts[product.code] || {
      setCost: (product.costPrice || 6000) * 24,
      costPrice: product.costPrice || Math.round((product.price || 15000) * 0.45),
      extraCost: product.extraCost !== undefined ? product.extraCost : 300,
      suggestedPrice: product.suggestedPrice || Math.round((product.price || 15000) * 0.8),
    };

    const costPrice = product.costPrice !== undefined ? Number(product.costPrice) : fallback.costPrice;
    const extraCost = product.extraCost !== undefined ? Number(product.extraCost) : fallback.extraCost;
    const setCost = product.setCost !== undefined ? Number(product.setCost) : (fallback.setCost || costPrice * 24);
    const suggestedPrice = product.suggestedPrice !== undefined ? Number(product.suggestedPrice) : fallback.suggestedPrice;
    const price = product.price !== undefined ? Number(product.price) : (fallback.price || 15000);

    const totalCost = costPrice + extraCost;
    const expectedProfit = price - totalCost;
    const profitMargin = price > 0 ? (expectedProfit / price) * 100 : 0;

    return {
      ...product,
      setCost,
      costPrice,
      extraCost,
      suggestedPrice,
      price,
      totalCost,
      expectedProfit,
      profitMargin,
      supplier: product.supplier || fallback.supplier || 'Xưởng nhập khẩu Blindbox Hà Nội',
      supplierContact: product.supplierContact || fallback.supplierContact || 'Liên hệ bộ phận nhập hàng',
      leadTime: product.leadTime || fallback.leadTime || '2–4 ngày',
    };
  });
}
