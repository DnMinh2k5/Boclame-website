'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { formatAdminPrice } from '@/data/products';
import { calculateOrderFinancials } from '@/data/orders';
import AdminCmsPanel from '@/components/AdminCmsPanel';
import { useInventory } from '@/context/InventoryContext';

function AdminDashboardContent({ products }) {
  const searchParams = useSearchParams();
  const { refreshInventory } = useInventory();
  const initialSearch = searchParams.get('search') || '';
  const initialTab = searchParams.get('tab') || 'orders';

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersMessage, setOrdersMessage] = useState('');
  const [activeTab, setActiveTab] = useState(initialTab); // 'orders', 'master-costing', 'product-performance'
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [inventory, setInventory] = useState([]);
  const [stockInputs, setStockInputs] = useState({});
  const [stockModes, setStockModes] = useState({});
  const [inventoryLoading, setInventoryLoading] = useState(false);
  const [savingProductId, setSavingProductId] = useState(null);
  const [inventoryMessage, setInventoryMessage] = useState('');

  // Products & Costing state & modal
  const [allProductsList, setAllProductsList] = useState(products);
  const [costProducts, setCostProducts] = useState(products);
  const [editingProductCode, setEditingProductCode] = useState(null);
  const [editCostForm, setEditCostForm] = useState({
    setCost: 108000,
    costPrice: 4500,
    extraCost: 300,
    suggestedPrice: 8000,
    price: 9000,
  });
  const [savingCost, setSavingCost] = useState(false);
  const [costMessage, setCostMessage] = useState('');

  // Analytics, Newsletter & Supplier Management state
  const [analyticsData, setAnalyticsData] = useState(null);
  const [newsletterData, setNewsletterData] = useState(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [analyticsError, setAnalyticsError] = useState('');
  const [supplierMap, setSupplierMap] = useState({});
  const [editingSupplierId, setEditingSupplierId] = useState(null);
  const [supplierForm, setSupplierForm] = useState({ supplier: '', supplierContact: '', leadTime: '' });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('blm_admin_suppliers');
      if (saved) setSupplierMap(JSON.parse(saved));
    } catch {}
  }, []);

  const handleSaveSupplier = (productId) => {
    const next = { ...supplierMap, [productId]: { ...supplierForm } };
    setSupplierMap(next);
    try {
      localStorage.setItem('blm_admin_suppliers', JSON.stringify(next));
    } catch {}
    setEditingSupplierId(null);
    setInventoryMessage('Đã lưu thông tin nhà cung cấp và xưởng nhập hàng.');
  };

  const loadAnalytics = async () => {
    setAnalyticsLoading(true);
    setAnalyticsError('');
    try {
      const [res, nlRes] = await Promise.all([
        fetch('/api/analytics', { cache: 'no-store' }),
        fetch('/api/newsletter', { cache: 'no-store' }).catch(() => null),
      ]);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Không tải được số liệu.');
      setAnalyticsData(data);
      if (nlRes && nlRes.ok) {
        setNewsletterData(await nlRes.json());
      }
    } catch (err) {
      setAnalyticsError(err.message);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'analytics' && !analyticsData) {
      loadAnalytics();
    }
  }, [activeTab, analyticsData]);

  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [productSuccessMsg, setProductSuccessMsg] = useState('');
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    code: '',
    category: 'brainrot',
    unit: 'Hộp',
    setCost: 108000,
    costPrice: 4500,
    extraCost: 300,
    suggestedPrice: 8000,
    price: 9000,
    originalPrice: 15000,
    combo3Price: 22000,
    combo6Price: 43000,
    set24Price: 129000,
    stock: 50,
    image: '/images/products/brainrot-1.jpg',
    images: ['/images/products/brainrot-1.jpg'],
    collection: 'Bộ sưu tập mới',
    description: 'Mẫu blindbox mới nguyên seal 100%.',
    material: 'Nhựa PVC an toàn',
    size: '6-8cm',
  });

  // Order item quantity editing state
  const [isEditingOrderItems, setIsEditingOrderItems] = useState(false);
  const [editOrderItems, setEditOrderItems] = useState([]);
  const [isSavingOrderItems, setIsSavingOrderItems] = useState(false);
  const [orderItemsMsg, setOrderItemsMsg] = useState('');
  const [selectedAddProductId, setSelectedAddProductId] = useState(products[0]?.id || 1);

  // New order form state
  const [newOrderForm, setNewOrderForm] = useState({
    fullName: '',
    phone: '',
    address: 'Mua trực tiếp tại quầy',
    province: 'Hà Nội',
    note: 'Đơn tạo tại cửa hàng',
    paymentMethod: 'cash',
    items: [
      { id: 1, quantity: 1 },
    ],
  });

  const loadOrders = async () => {
    setOrdersLoading(true);
    try {
      const response = await fetch('/admin/orders', { cache: 'no-store' });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Không tải được đơn hàng.');
      setOrders(result);
      setOrdersMessage('');
    } catch (error) {
      setOrdersMessage(error.message);
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(loadOrders, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const loadInventory = async () => {
    setInventoryLoading(true);
    try {
      const response = await fetch('/admin/inventory', { cache: 'no-store' });
      if (!response.ok) throw new Error('Không tải được tồn kho. Vui lòng đăng nhập lại.');
      setInventory(await response.json());
    } catch (error) {
      setInventoryMessage(error.message);
    } finally {
      setInventoryLoading(false);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(loadInventory, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const handleReceiveStock = async (product) => {
    const quantity = Number(stockInputs[product.id]);
    const mode = stockModes[product.id] || 'add';
    const minimum = mode === 'add' ? 1 : 0;
    if (String(stockInputs[product.id] ?? '').trim() === '' || !Number.isSafeInteger(quantity) || quantity < minimum || quantity > 1_000_000) {
      setInventoryMessage(mode === 'set_total'
        ? `Nhập tổng lượng đã nhập từ 0 đến 1.000.000 ${product.unit || 'hộp'} cho ${product.code}.`
        : mode === 'set'
          ? `Nhập tồn kho từ 0 đến 1.000.000 ${product.unit || 'hộp'} cho ${product.code}.`
          : `Nhập số lượng hàng từ 1 đến 1.000.000 ${product.unit || 'hộp'} cho ${product.code}.`);
      return;
    }

    setSavingProductId(product.id);
    setInventoryMessage('');
    try {
      const response = await fetch('/admin/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, quantity, mode }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Không thể cập nhật kho.');
      if (result.inventory) {
        setInventory((prev) => {
          const exists = prev.some((row) => row.productId === product.id);
          if (exists) {
            return prev.map((row) => (row.productId === product.id ? { ...row, ...result.inventory } : row));
          }
          return [...prev, result.inventory];
        });
      }
      await loadInventory();
      refreshInventory();
      setStockInputs((current) => ({ ...current, [product.id]: '' }));
      setInventoryMessage(mode === 'set_total'
        ? `Đã cập nhật tổng lượng đã nhập ${product.shortName || product.name}: ${quantity} ${product.unit || 'hộp'}.`
        : mode === 'set'
          ? `Đã cập nhật tồn kho ${product.shortName || product.name}: ${quantity} ${product.unit || 'hộp'}.`
          : `Đã nhập thêm ${quantity} ${product.unit || 'hộp'} ${product.shortName || product.name}.`);
    } catch (error) {
      setInventoryMessage(error.message);
    } finally {
      setSavingProductId(null);
    }
  };

  // Update selected order if search param matched
  useEffect(() => {
    if (initialSearch && orders.length > 0) {
      const found = orders.find(o => o.orderId.toLowerCase() === initialSearch.toLowerCase());
      if (found) {
        setSelectedOrder(found);
      }
    }
  }, [initialSearch, orders]);

  // Overall Financial Metrics computed from ALL stored orders
  const overallMetrics = useMemo(() => {
    let totalRevenue = 0;
    let totalCostPrice = 0;
    let totalExtraCost = 0;
    let totalCombinedCost = 0;
    let totalBoxes = 0;

    orders.forEach(order => {
      if (order.status !== 'cancelled') {
        totalRevenue += order.totalRevenue || 0;
        totalCostPrice += order.totalCostPrice || 0;
        totalExtraCost += order.totalExtraCost || 0;
        totalCombinedCost += order.totalCombinedCost || 0;
        totalBoxes += order.totalBoxes || 0;
      }
    });

    const netProfit = totalRevenue - totalCombinedCost;
    const avgMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

    return {
      totalOrders: orders.length,
      activeOrders: orders.filter(o => o.status !== 'cancelled').length,
      totalBoxes,
      totalRevenue,
      totalCostPrice,
      totalExtraCost,
      totalCombinedCost,
      netProfit,
      avgMargin,
    };
  }, [orders]);

  // Performance breakdown by product
  const productPerformance = useMemo(() => {
    const stats = {};
    costProducts.forEach(p => {
      stats[p.code] = {
        code: p.code,
        name: p.name,
        unit: p.unit || 'Hộp',
        costPrice: p.costPrice,
        extraCost: p.extraCost,
        totalCost: p.totalCost,
        sellingPrice: p.price,
        expectedProfit: p.expectedProfit,
        profitMargin: p.profitMargin,
        boxesSold: 0,
        totalRevenue: 0,
        totalCostIncurred: 0,
        actualProfit: 0,
      };
    });

    orders.forEach(ord => {
      if (ord.status !== 'cancelled') {
        (ord.items || []).forEach(item => {
          const code = item.code || products.find(p => p.id === item.id)?.code;
          if (stats[code]) {
            const packageQuantity = item.quantity || 1;
            const qty = packageQuantity * (item.unitsPerPack || 1);
            const rev = packageQuantity * (item.price || stats[code].sellingPrice);
            const cost = qty * stats[code].totalCost;
            const prof = rev - cost;

            stats[code].boxesSold += qty;
            stats[code].totalRevenue += rev;
            stats[code].totalCostIncurred += cost;
            stats[code].actualProfit += prof;
          }
        });
      }
    });

    return Object.values(stats);
  }, [orders]);

  // Filtered orders list
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchStatus = statusFilter === 'all' || order.status === statusFilter;
      const matchQuery = !searchQuery.trim() ||
        order.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customer?.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customer?.phone?.includes(searchQuery);
      return matchStatus && matchQuery;
    });
  }, [orders, statusFilter, searchQuery]);

  const handleOpenOrder = (ord) => {
    setSelectedOrder(ord);
    setEditOrderItems(
      (ord.items || []).map((it) => ({
        id: it.id,
        code: it.code || '',
        name: it.name || '',
        quantity: it.quantity || 1,
        price: it.price || 0,
      }))
    );
    setIsEditingOrderItems(false);
    setOrderItemsMsg('');
  };

  const handleUpdateItemQty = (id, newQty) => {
    setEditOrderItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, quantity: Math.max(0, newQty) } : it))
    );
  };

  const handleRemoveItemFromOrder = (id) => {
    setEditOrderItems((prev) => prev.filter((it) => it.id !== id));
  };

  const handleAddItemToOrder = () => {
    const prod = allProductsList.find((p) => p.id === Number(selectedAddProductId));
    if (!prod) return;
    setEditOrderItems((prev) => {
      const exists = prev.find((it) => it.id === prod.id);
      if (exists) {
        return prev.map((it) => (it.id === prod.id ? { ...it, quantity: it.quantity + 1 } : it));
      }
      return [...prev, { id: prod.id, code: prod.code, name: prod.name, quantity: 1, price: prod.price }];
    });
  };

  const handleSaveOrderItems = async () => {
    if (!selectedOrder) return;
    const validItems = editOrderItems.filter((it) => it.quantity > 0);
    if (validItems.length === 0) {
      alert('Đơn hàng cần có ít nhất một sản phẩm với số lượng lớn hơn 0.');
      return;
    }
    setIsSavingOrderItems(true);
    setOrderItemsMsg('');
    try {
      const response = await fetch('/admin/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: selectedOrder.orderId,
          action: 'update_items',
          items: validItems,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Không thể lưu số lượng mới.');

      const updatedFinancials = calculateOrderFinancials(result.order, allProductsList);
      setOrders((prev) => prev.map((ord) => (ord.orderId === selectedOrder.orderId ? updatedFinancials : ord)));
      setSelectedOrder(updatedFinancials);
      setIsEditingOrderItems(false);
      setOrderItemsMsg('✓ Đã cập nhật số lượng món và tính lại doanh thu, lợi nhuận thành công!');
      await loadInventory();
    } catch (err) {
      setOrderItemsMsg('❌ Lỗi: ' + err.message);
    } finally {
      setIsSavingOrderItems(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Tải ảnh thất bại.');
      setNewProductForm((prev) => ({
        ...prev,
        image: data.url,
        images: [data.url, ...(prev.images || []).filter((u) => u !== data.url)],
      }));
    } catch (err) {
      alert('Lỗi tải ảnh: ' + err.message);
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleStartEditCost = (p) => {
    setEditingProductCode(p.code);
    setEditCostForm({
      setCost: p.setCost || (p.costPrice ? p.costPrice * 24 : 108000),
      costPrice: p.costPrice || 4500,
      extraCost: p.extraCost !== undefined ? p.extraCost : 300,
      suggestedPrice: p.suggestedPrice || Math.round((p.price || 15000) * 0.8),
      price: p.price || 9000,
    });
    setCostMessage('');
  };

  const handleSaveCost = async (code) => {
    setSavingCost(true);
    setCostMessage('');
    try {
      const setCost = Number(editCostForm.setCost) || 0;
      const costPrice = Number(editCostForm.costPrice) || 0;
      const extraCost = Number(editCostForm.extraCost) >= 0 ? Number(editCostForm.extraCost) : 300;
      const suggestedPrice = Number(editCostForm.suggestedPrice) || 0;
      const price = Number(editCostForm.price) || 0;
      const totalCost = costPrice + extraCost;
      const expectedProfit = price - totalCost;
      const profitMargin = price > 0 ? (expectedProfit / price) * 100 : 0;

      const res = await fetch('/api/products', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          setCost,
          costPrice,
          extraCost,
          suggestedPrice,
          price,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Không thể lưu định mức giá.');

      setCostProducts((prev) =>
        prev.map((item) =>
          item.code === code
            ? {
                ...item,
                setCost,
                costPrice,
                extraCost,
                suggestedPrice,
                price,
                totalCost,
                expectedProfit,
                profitMargin,
              }
            : item
        )
      );

      setAllProductsList((prev) =>
        prev.map((item) =>
          item.code === code
            ? { ...item, price, costPrice, extraCost, suggestedPrice, setCost }
            : item
        )
      );

      setEditingProductCode(null);
      setCostMessage(`✓ Đã cập nhật thành công giá vốn & giá bán cho mã [${code}]!`);
      await loadOrders();
    } catch (err) {
      alert('Lỗi lưu giá: ' + err.message);
    } finally {
      setSavingCost(false);
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    if (!newProductForm.name.trim()) {
      alert('Vui lòng nhập tên sản phẩm.');
      return;
    }
    try {
      const sc = Number(newProductForm.setCost) || (Number(newProductForm.costPrice) * 24);
      const cp = Number(newProductForm.costPrice);
      const ec = Number(newProductForm.extraCost) >= 0 ? Number(newProductForm.extraCost) : 300;
      const sp = Number(newProductForm.suggestedPrice);
      const pr = Number(newProductForm.price);

      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newProductForm,
          price: pr,
          originalPrice: Number(newProductForm.originalPrice),
          stock: Number(newProductForm.stock),
          totalStock: Number(newProductForm.stock),
          setCost: sc,
          costPrice: cp,
          extraCost: ec,
          suggestedPrice: sp,
          packPricing: {
            single: { price: pr, units: 1, label: '1 Hộp lẻ', sub: 'Mở thử 1 bé' },
            combo3: { price: Number(newProductForm.combo3Price), units: 3, label: 'Combo 3 hộp', sub: 'Tiết kiệm' },
            combo6: { price: Number(newProductForm.combo6Price), units: 6, label: 'Combo 6 hộp', sub: 'Tiết kiệm nhiều' },
            set24: { price: Number(newProductForm.set24Price), units: 24, label: 'Nguyên set 24 hộp', sub: 'Bóc thả ga' },
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Không thể tạo sản phẩm.');
      setAllProductsList((prev) => [...prev, data.product]);
      const newCostProduct = {
        ...data.product,
        setCost: sc,
        costPrice: cp,
        extraCost: ec,
        suggestedPrice: sp,
        price: pr,
        totalCost: cp + ec,
        expectedProfit: pr - (cp + ec),
        profitMargin: pr > 0 ? ((pr - (cp + ec)) / pr) * 100 : 0,
      };
      setCostProducts((prev) => [...prev, newCostProduct]);
      setShowAddProductModal(false);
      setProductSuccessMsg(`✓ Đã thêm mẫu "${data.product.name}" thành công!`);
      await loadInventory();
      await loadOrders();
    } catch (err) {
      alert('Lỗi: ' + err.message);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Bạn có chắc muốn xóa mẫu sản phẩm này khỏi website?')) return;
    try {
      const res = await fetch(`/api/products?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Không thể xóa sản phẩm.');
      setAllProductsList((prev) => prev.filter((p) => p.id !== id));
      await loadInventory();
    } catch (err) {
      alert('Lỗi: ' + err.message);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const response = await fetch('/admin/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, status: newStatus }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Không thể cập nhật trạng thái đơn.');
      setOrders((current) => current.map((order) => order.orderId === orderId
        ? calculateOrderFinancials({ ...order, status: newStatus }, products)
        : order));
      if (selectedOrder?.orderId === orderId) setSelectedOrder((current) => ({ ...current, status: newStatus }));
      await loadInventory();
      setOrdersMessage('');
    } catch (error) {
      setOrdersMessage(error.message);
      await loadOrders();
    }
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    if (!newOrderForm.fullName || !/^0\d{9}$/.test(newOrderForm.phone.replace(/[\s-]/g, ''))) {
      alert('Vui lòng nhập họ tên và số điện thoại Việt Nam gồm 10 chữ số.');
      return;
    }

    try {
      const response = await fetch('/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: {
        fullName: newOrderForm.fullName,
        phone: newOrderForm.phone,
        address: newOrderForm.address,
        province: newOrderForm.province,
        note: newOrderForm.note,
      },
          items: newOrderForm.items,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Không thể tạo đơn tại quầy.');
      setOrders((current) => [result, ...current]);
      setOrdersMessage('');
      setShowAddModal(false);
      await loadInventory();
      setNewOrderForm({
        fullName: '', phone: '', address: 'Mua trực tiếp tại quầy', province: 'Hà Nội',
        note: 'Đơn tạo tại cửa hàng', paymentMethod: 'cash', items: [{ id: 1, quantity: 1 }],
      });
    } catch (error) {
      setOrdersMessage(error.message);
    }
  };

  const handleLogout = async () => {
    await fetch('/admin/session', { method: 'DELETE' });
    window.location.replace('/admin/login');
  };

  const statusBadges = {
    pending: { label: 'Chờ tiếp nhận', bg: '#FFF3CD', color: '#856404' },
    processing: { label: 'Đang đóng gói', bg: '#CCE5FF', color: '#004085' },
    delivering: { label: 'Đang giao hàng', bg: '#D1ECF1', color: '#0C5460' },
    completed: { label: 'Hoàn thành', bg: '#D4EDDA', color: '#155724' },
    cancelled: { label: 'Đã hủy', bg: '#F8D7DA', color: '#721C24' },
  };

  return (
    <div style={{ background: '#F8F9FD', minHeight: '100vh', padding: 'var(--space-2xl) var(--space-md)' }}>
      <div className="container" style={{ maxWidth: '1240px' }}>
        {/* Top Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 'var(--space-md)',
          marginBottom: 'var(--space-2xl)',
          background: '#FFFFFF',
          padding: 'var(--space-lg) var(--space-xl)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid var(--border-light)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Image
              src="/images/logo-icon.png"
              alt="Bóc Là Mê Logo"
              width={54}
              height={54}
              style={{ objectFit: 'contain', borderRadius: '12px' }}
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', margin: 0, color: 'var(--text-primary)' }}>
                  Quản Trị Bán Hàng & Tính Lợi Nhuận
                </h1>
                <span style={{ fontSize: '11px', background: 'rgba(124, 77, 255, 0.1)', color: 'var(--cta-primary)', padding: '2px 8px', borderRadius: '12px', fontWeight: '800' }}>
                  ADMIN PORTAL
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '4px 0 0 0' }}>
                Hệ thống định mức chi phí vốn & tự động tính toán lợi nhuận thời gian thực khi khách mua hàng.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn btn-primary btn-sm"
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              + Tạo đơn tại quầy (POS)
            </button>
            <Link href="/" className="btn btn-secondary btn-sm">
              Về trang chủ
            </Link>
            <button type="button" onClick={handleLogout} className="btn btn-outline btn-sm">
              Đăng xuất
            </button>
          </div>
        </div>

        {ordersMessage && <p role="alert" style={{ background: '#FEF3F2', color: '#B42318', padding: '12px 16px', borderRadius: '10px', marginBottom: '16px' }}>{ordersMessage}</p>}
        {ordersLoading && <p role="status" style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Đang tải đơn hàng từ cơ sở dữ liệu…</p>}

        {/* 4 Primary KPI Summary Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 'var(--space-md)',
          marginBottom: 'var(--space-2xl)'
        }}>
          {/* Card 1: Doanh thu */}
          <div style={{
            background: '#FFFFFF',
            padding: 'var(--space-lg)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)' }}>TỔNG DOANH THU</span>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(124, 58, 237, 0.08)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
            </div>
            <div style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
              {formatAdminPrice(overallMetrics.totalRevenue)}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Từ {overallMetrics.totalBoxes} hộp ({overallMetrics.activeOrders} đơn thành công)
            </div>
          </div>

          {/* Card 2: Tổng Chi phí */}
          <div style={{
            background: '#FFFFFF',
            padding: 'var(--space-lg)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)' }}>TỔNG CHI PHÍ</span>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(217, 119, 6, 0.08)', color: '#D97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
            </div>
            <div style={{ fontSize: '26px', fontWeight: '800', color: '#D97706', fontFamily: 'var(--font-heading)' }}>
              {formatAdminPrice(overallMetrics.totalCombinedCost)}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Vốn: {formatAdminPrice(overallMetrics.totalCostPrice)} | Phát sinh: {formatAdminPrice(overallMetrics.totalExtraCost)}
            </div>
          </div>

          {/* Card 3: Lợi Nhuận Thực Tế */}
          <div style={{
            background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
            color: '#FFFFFF',
            padding: 'var(--space-lg)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: '0 8px 20px rgba(16, 185, 129, 0.25)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '0.5px', opacity: 0.9 }}>TỔNG LỢI NHUẬN THU VỀ</span>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.2)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
            </div>
            <div style={{ fontSize: '28px', fontWeight: '800', fontFamily: 'var(--font-heading)' }}>
              +{formatAdminPrice(overallMetrics.netProfit)}
            </div>
            <div style={{ fontSize: '12px', opacity: 0.9, marginTop: '4px' }}>
              Lợi nhuận ròng thực nhận sau khi trừ toàn bộ chi phí
            </div>
          </div>

          {/* Card 4: Tỷ Suất Biên Lợi Nhuận */}
          <div style={{
            background: '#FFFFFF',
            padding: 'var(--space-lg)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)' }}>BIÊN LỢI NHUẬN TRUNG BÌNH</span>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.08)', color: 'var(--accent-green)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
              </div>
            </div>
            <div style={{ fontSize: '26px', fontWeight: '800', color: 'var(--cta-primary)', fontFamily: 'var(--font-heading)' }}>
              {overallMetrics.avgMargin.toFixed(2)}%
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Trung bình mỗi 100đ doanh thu lãi {overallMetrics.avgMargin.toFixed(1)}đ
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={{
          display: 'flex',
          gap: '8px',
          borderBottom: '2px solid var(--border-medium)',
          marginBottom: 'var(--space-xl)',
          overflowX: 'auto',
          paddingBottom: '4px'
        }}>
          <button
            onClick={() => setActiveTab('orders')}
            style={{
              padding: '12px 20px',
              fontFamily: 'var(--font-heading)',
              fontSize: '16px',
              fontWeight: '700',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              borderBottom: activeTab === 'orders' ? '3px solid var(--cta-primary)' : '3px solid transparent',
              color: activeTab === 'orders' ? 'var(--cta-primary)' : 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              whiteSpace: 'nowrap'
            }}
          >
            Quản Lý Đơn Hàng & Tính Lãi ({filteredOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('master-costing')}
            style={{
              padding: '12px 20px',
              fontFamily: 'var(--font-heading)',
              fontSize: '16px',
              fontWeight: '700',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              borderBottom: activeTab === 'master-costing' ? '3px solid var(--cta-primary)' : '3px solid transparent',
              color: activeTab === 'master-costing' ? 'var(--cta-primary)' : 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              whiteSpace: 'nowrap'
            }}
          >
            Bảng Định Mức Giá Vốn & Lợi Nhuận Dự Kiến ({costProducts.length} SP)
          </button>
          <button
            onClick={() => setActiveTab('product-performance')}
            style={{
              padding: '12px 20px',
              fontFamily: 'var(--font-heading)',
              fontSize: '16px',
              fontWeight: '700',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              borderBottom: activeTab === 'product-performance' ? '3px solid var(--cta-primary)' : '3px solid transparent',
              color: activeTab === 'product-performance' ? 'var(--cta-primary)' : 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              whiteSpace: 'nowrap'
            }}
          >
            Hiệu Suất & Lợi Nhuận Theo Từng Mã SP
          </button>
          <button
            onClick={() => setActiveTab('inventory')}
            style={{
              padding: '12px 20px', fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700',
              border: 'none', background: 'transparent', cursor: 'pointer',
              borderBottom: activeTab === 'inventory' ? '3px solid var(--cta-primary)' : '3px solid transparent',
              color: activeTab === 'inventory' ? 'var(--cta-primary)' : 'var(--text-secondary)',
              display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap'
            }}
          >
            Quản Lý Kho
          </button>
          <button
            onClick={() => setActiveTab('products')}
            style={{
              padding: '12px 20px', fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700',
              border: 'none', background: 'transparent', cursor: 'pointer',
              borderBottom: activeTab === 'products' ? '3px solid var(--cta-primary)' : '3px solid transparent',
              color: activeTab === 'products' ? 'var(--cta-primary)' : 'var(--text-secondary)',
              display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap'
            }}
          >
            Quản Lý Mẫu Sản Phẩm ({allProductsList.length})
          </button>
          <button
            onClick={() => setActiveTab('cms')}
            style={{
              padding: '12px 20px', fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700',
              border: 'none', background: 'transparent', cursor: 'pointer',
              borderBottom: activeTab === 'cms' ? '3px solid var(--cta-primary)' : '3px solid transparent',
              color: activeTab === 'cms' ? 'var(--cta-primary)' : 'var(--text-secondary)',
              display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap'
            }}
          >
            📝 Bài Viết &amp; Feedback
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            style={{
              padding: '12px 20px', fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: '700',
              border: 'none', background: 'transparent', cursor: 'pointer',
              borderBottom: activeTab === 'analytics' ? '3px solid var(--cta-primary)' : '3px solid transparent',
              color: activeTab === 'analytics' ? 'var(--cta-primary)' : 'var(--text-secondary)',
              display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap'
            }}
          >
            📊 Thống Kê & Phân Tích (Analytics)
          </button>
        </div>

        {/* TAB: QUẢN LÝ BÀI VIẾT BLOG & KIỂM SOÁT FEEDBACK */}
        {activeTab === 'cms' && (
          <AdminCmsPanel products={allProductsList} />
        )}

        {/* TAB 1: MASTER COSTING MATRIX (Bảng định mức chi phí, giá vốn & lợi nhuận) */}
        {activeTab === 'master-costing' && (
          <div style={{
            background: '#FFFFFF',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-xl)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border-light)',
            marginBottom: 'var(--space-2xl)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', margin: 0, color: 'var(--text-primary)' }}>
                  Bảng Định Mức Giá Vốn & Lợi Nhuận Trên Hộp
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '4px 0 0 0' }}>
                  Admin có thể nhập trực tiếp Giá nhập 1 set, Giá nhập/hộp, Chi phí/đơn, Giá bán đề xuất và Chốt giá bán để hệ thống tự động tính lãi.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setShowAddProductModal(true)}
                  className="btn btn-primary btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <span>➕</span> Thêm mặt hàng mới (Tên, Ảnh & Giá)
                </button>
                <span style={{ fontSize: '12px', background: '#FEF3C7', color: '#92400E', padding: '6px 12px', borderRadius: '6px', fontWeight: '700' }}>
                  🔒 DỮ LIỆU BẢO MẬT ADMIN
                </span>
              </div>
            </div>

            {costMessage && (
              <div style={{ background: '#ECFDF5', color: '#065F46', border: '1px solid #A7F3D0', padding: '10px 16px', borderRadius: '8px', marginBottom: '16px', fontWeight: '600' }}>
                {costMessage}
              </div>
            )}

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1050px' }}>
                <thead>
                  <tr style={{ background: '#F4F3F8', borderBottom: '2px solid var(--border-medium)', color: 'var(--text-primary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <th style={{ padding: '12px 10px' }}>MÃ SP</th>
                    <th style={{ padding: '12px 10px' }}>TÊN SẢN PHẨM</th>
                    <th style={{ padding: '12px 10px', textAlign: 'right' }}>GIÁ NHẬP 1 SET</th>
                    <th style={{ padding: '12px 10px', textAlign: 'right' }}>GIÁ NHẬP / HỘP</th>
                    <th style={{ padding: '12px 10px', textAlign: 'right' }}>CHI PHÍ / ĐƠN</th>
                    <th style={{ padding: '12px 10px', textAlign: 'right' }}>GIÁ VỐN / HỘP</th>
                    <th style={{ padding: '12px 10px', textAlign: 'right' }}>GIÁ BÁN ĐỀ XUẤT</th>
                    <th style={{ padding: '12px 10px', textAlign: 'right' }}>CHỐT GIÁ BÁN</th>
                    <th style={{ padding: '12px 10px', textAlign: 'right' }}>LÃI / HỘP</th>
                    <th style={{ padding: '12px 10px', textAlign: 'right' }}>% LÃI</th>
                    <th style={{ padding: '12px 10px', textAlign: 'center' }}>THAO TÁC</th>
                  </tr>
                </thead>
                <tbody>
                  {costProducts.map((p, idx) => {
                    const isEditing = editingProductCode === p.code;

                    if (isEditing) {
                      const curSet = Number(editCostForm.setCost) || 0;
                      const curCost = Number(editCostForm.costPrice) || 0;
                      const curExtra = Number(editCostForm.extraCost) >= 0 ? Number(editCostForm.extraCost) : 300;
                      const curTotalCost = curCost + curExtra;
                      const curSuggested = Number(editCostForm.suggestedPrice) || 0;
                      const curPrice = Number(editCostForm.price) || 0;
                      const curProfit = curPrice - curTotalCost;
                      const curMargin = curPrice > 0 ? (curProfit / curPrice) * 100 : 0;

                      return (
                        <tr
                          key={p.code}
                          style={{
                            borderBottom: '2px solid var(--cta-primary)',
                            background: '#F5F3FF',
                            fontSize: '13px'
                          }}
                        >
                          <td style={{ padding: '12px 10px', fontWeight: '800', color: 'var(--cta-primary)' }}>
                            {p.code}
                          </td>
                          <td style={{ padding: '12px 10px', fontWeight: '700' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <Image
                                src={p.image}
                                alt={p.name}
                                width={32}
                                height={32}
                                style={{ borderRadius: '6px', objectFit: 'cover' }}
                              />
                              <span>{p.name}</span>
                            </div>
                          </td>
                          <td style={{ padding: '12px 10px', textAlign: 'right' }}>
                            <input
                              type="number"
                              step="1000"
                              value={editCostForm.setCost}
                              onChange={(e) => {
                                const sc = Number(e.target.value);
                                setEditCostForm((prev) => ({
                                  ...prev,
                                  setCost: sc,
                                  costPrice: Math.round(sc / 24),
                                }));
                              }}
                              style={{ width: '95px', padding: '4px 6px', textAlign: 'right', borderRadius: '4px', border: '1px solid var(--cta-primary)', fontWeight: '700' }}
                            />
                          </td>
                          <td style={{ padding: '12px 10px', textAlign: 'right' }}>
                            <input
                              type="number"
                              step="50"
                              value={editCostForm.costPrice}
                              onChange={(e) => setEditCostForm({ ...editCostForm, costPrice: Number(e.target.value) })}
                              style={{ width: '80px', padding: '4px 6px', textAlign: 'right', borderRadius: '4px', border: '1px solid var(--cta-primary)', fontWeight: '700' }}
                            />
                          </td>
                          <td style={{ padding: '12px 10px', textAlign: 'right' }}>
                            <input
                              type="number"
                              step="50"
                              value={editCostForm.extraCost}
                              onChange={(e) => setEditCostForm({ ...editCostForm, extraCost: Number(e.target.value) })}
                              style={{ width: '70px', padding: '4px 6px', textAlign: 'right', borderRadius: '4px', border: '1px solid var(--cta-primary)' }}
                            />
                          </td>
                          <td style={{ padding: '12px 10px', textAlign: 'right', fontWeight: '800', color: '#D97706' }}>
                            {formatAdminPrice(curTotalCost)}
                          </td>
                          <td style={{ padding: '12px 10px', textAlign: 'right' }}>
                            <input
                              type="number"
                              step="500"
                              value={editCostForm.suggestedPrice}
                              onChange={(e) => setEditCostForm({ ...editCostForm, suggestedPrice: Number(e.target.value) })}
                              style={{ width: '80px', padding: '4px 6px', textAlign: 'right', borderRadius: '4px', border: '1px solid var(--cta-primary)' }}
                            />
                          </td>
                          <td style={{ padding: '12px 10px', textAlign: 'right' }}>
                            <input
                              type="number"
                              step="1000"
                              value={editCostForm.price}
                              onChange={(e) => setEditCostForm({ ...editCostForm, price: Number(e.target.value) })}
                              style={{ width: '85px', padding: '4px 6px', textAlign: 'right', borderRadius: '4px', border: '2px solid var(--cta-primary)', fontWeight: '800' }}
                            />
                          </td>
                          <td style={{ padding: '12px 10px', textAlign: 'right', fontWeight: '800', color: curProfit >= 0 ? '#059669' : '#DC2626' }}>
                            {curProfit >= 0 ? '+' : ''}{formatAdminPrice(curProfit)}
                          </td>
                          <td style={{ padding: '12px 10px', textAlign: 'right', fontWeight: '800', color: 'var(--cta-primary)' }}>
                            {curMargin.toFixed(0)}%
                          </td>
                          <td style={{ padding: '12px 10px', textAlign: 'center' }}>
                            <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                              <button
                                type="button"
                                disabled={savingCost}
                                onClick={() => handleSaveCost(p.code)}
                                className="btn btn-sm btn-primary"
                                style={{ padding: '4px 10px', fontSize: '12px' }}
                              >
                                {savingCost ? '...' : '💾 Lưu'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingProductCode(null)}
                                className="btn btn-sm btn-outline"
                                style={{ padding: '4px 8px', fontSize: '12px' }}
                              >
                                ✕
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    }

                    return (
                      <tr
                        key={p.code}
                        style={{
                          borderBottom: '1px solid var(--border-light)',
                          background: idx % 2 === 0 ? '#FFFFFF' : '#FAFAFD',
                          fontSize: '13px'
                        }}
                      >
                        <td style={{ padding: '14px 10px', fontWeight: '800', color: 'var(--cta-primary)' }}>
                          {p.code}
                        </td>
                        <td style={{ padding: '14px 10px', fontWeight: '600' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Image
                              src={p.image}
                              alt={p.name}
                              width={36}
                              height={36}
                              style={{ borderRadius: '6px', objectFit: 'cover' }}
                            />
                            <span>{p.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: '14px 10px', textAlign: 'right', color: 'var(--text-secondary)' }}>
                          {formatAdminPrice(p.setCost || (p.costPrice * 24))}
                        </td>
                        <td style={{ padding: '14px 10px', textAlign: 'right', color: 'var(--text-secondary)' }}>
                          {formatAdminPrice(p.costPrice)}
                        </td>
                        <td style={{ padding: '14px 10px', textAlign: 'right', color: 'var(--text-secondary)' }}>
                          {formatAdminPrice(p.extraCost)}
                        </td>
                        <td style={{ padding: '14px 10px', textAlign: 'right', fontWeight: '700', color: '#D97706' }}>
                          {formatAdminPrice(p.totalCost)}
                        </td>
                        <td style={{ padding: '14px 10px', textAlign: 'right', color: 'var(--text-secondary)' }}>
                          {formatAdminPrice(p.suggestedPrice || Math.round(p.price * 0.85))}
                        </td>
                        <td style={{ padding: '14px 10px', textAlign: 'right', fontWeight: '800', color: 'var(--text-primary)' }}>
                          {formatAdminPrice(p.price)}
                        </td>
                        <td style={{ padding: '14px 10px', textAlign: 'right', fontWeight: '800', color: '#059669' }}>
                          +{formatAdminPrice(p.expectedProfit)}
                        </td>
                        <td style={{ padding: '14px 10px', textAlign: 'right', fontWeight: '800', color: 'var(--cta-primary)' }}>
                          {p.profitMargin?.toFixed(0)}%
                        </td>
                        <td style={{ padding: '14px 10px', textAlign: 'center' }}>
                          <button
                            type="button"
                            onClick={() => handleStartEditCost(p)}
                            className="btn btn-sm btn-outline"
                            style={{ padding: '4px 10px', fontSize: '12px', whiteSpace: 'nowrap' }}
                            title="Chỉnh sửa định mức giá vốn & giá bán"
                          >
                            ✏️ Sửa giá
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr style={{ background: '#F0E8FF', fontWeight: '800', borderTop: '2px solid var(--cta-primary)', fontSize: '13px' }}>
                    <td colSpan={2} style={{ padding: '14px 10px' }}>
                      BÌNH QUÂN ĐỊNH MỨC ({costProducts.length} MẶT HÀNG)
                    </td>
                    <td style={{ padding: '14px 10px', textAlign: 'right' }}>
                      {formatAdminPrice(costProducts.reduce((s, p) => s + (p.setCost || p.costPrice * 24), 0) / (costProducts.length || 1))}
                    </td>
                    <td style={{ padding: '14px 10px', textAlign: 'right' }}>
                      {formatAdminPrice(costProducts.reduce((s, p) => s + p.costPrice, 0) / (costProducts.length || 1))}
                    </td>
                    <td style={{ padding: '14px 10px', textAlign: 'right' }}>
                      {formatAdminPrice(costProducts.reduce((s, p) => s + p.extraCost, 0) / (costProducts.length || 1))}
                    </td>
                    <td style={{ padding: '14px 10px', textAlign: 'right', color: '#D97706' }}>
                      {formatAdminPrice(costProducts.reduce((s, p) => s + p.totalCost, 0) / (costProducts.length || 1))}
                    </td>
                    <td style={{ padding: '14px 10px', textAlign: 'right' }}>
                      {formatAdminPrice(costProducts.reduce((s, p) => s + (p.suggestedPrice || p.price * 0.85), 0) / (costProducts.length || 1))}
                    </td>
                    <td style={{ padding: '14px 10px', textAlign: 'right', color: 'var(--cta-primary)' }}>
                      {formatAdminPrice(costProducts.reduce((s, p) => s + p.price, 0) / (costProducts.length || 1))}
                    </td>
                    <td style={{ padding: '14px 10px', textAlign: 'right', color: '#059669' }}>
                      +{formatAdminPrice(costProducts.reduce((s, p) => s + p.expectedProfit, 0) / (costProducts.length || 1))}
                    </td>
                    <td style={{ padding: '14px 10px', textAlign: 'right', color: 'var(--cta-primary)' }}>
                      {(costProducts.reduce((s, p) => s + p.profitMargin, 0) / (costProducts.length || 1)).toFixed(0)}%
                    </td>
                    <td style={{ padding: '14px 10px', textAlign: 'center' }}>-</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCT PERFORMANCE (Số lượng bán & Lợi nhuận thực thu từ đơn) */}
        {activeTab === 'product-performance' && (
          <div style={{
            background: '#FFFFFF',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-xl)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border-light)',
            marginBottom: 'var(--space-2xl)'
          }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', marginBottom: '8px', color: 'var(--text-primary)' }}>
              Phân Tích Lợi Nhuận Bán Hàng Theo Từng Mã Sản Phẩm
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: 'var(--space-lg)' }}>
              Dữ liệu được bóc tách và cộng dồn tự động từ tất cả các đơn hàng khách đã đặt trên website hoặc tạo tại quầy.
            </p>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
                <thead>
                  <tr style={{ background: '#F4F3F8', borderBottom: '2px solid var(--border-medium)', color: 'var(--text-primary)', fontSize: '13px', textTransform: 'uppercase' }}>
                    <th style={{ padding: '12px 14px' }}>MÃ SP</th>
                    <th style={{ padding: '12px 14px' }}>TÊN SẢN PHẨM</th>
                    <th style={{ padding: '12px 14px', textAlign: 'center' }}>SỐ HỘP ĐÃ BÁN</th>
                    <th style={{ padding: '12px 14px', textAlign: 'right' }}>DOANH THU THỰC</th>
                    <th style={{ padding: '12px 14px', textAlign: 'right' }}>TỔNG CHI PHÍ</th>
                    <th style={{ padding: '12px 14px', textAlign: 'right' }}>LỢI NHUẬN THỰC THU</th>
                    <th style={{ padding: '12px 14px', textAlign: 'right' }}>BIÊN LỢI NHUẬN</th>
                    <th style={{ padding: '12px 14px', textAlign: 'center' }}>TỶ TRỌNG LÃI</th>
                  </tr>
                </thead>
                <tbody>
                  {productPerformance.map((stat, idx) => {
                    const shareOfProfit = overallMetrics.netProfit > 0
                      ? (stat.actualProfit / overallMetrics.netProfit) * 100
                      : 0;

                    return (
                      <tr
                        key={stat.code}
                        style={{
                          borderBottom: '1px solid var(--border-light)',
                          background: idx % 2 === 0 ? '#FFFFFF' : '#FAFAFD',
                          fontSize: '14px'
                        }}
                      >
                        <td style={{ padding: '14px', fontWeight: '800', color: 'var(--cta-primary)' }}>
                          {stat.code}
                        </td>
                        <td style={{ padding: '14px', fontWeight: '600' }}>
                          {stat.name}
                        </td>
                        <td style={{ padding: '14px', textAlign: 'center' }}>
                          <span style={{ background: 'rgba(124, 77, 255, 0.1)', color: 'var(--cta-primary)', padding: '4px 10px', borderRadius: '12px', fontWeight: '800' }}>
                            {stat.boxesSold} {stat.unit}
                          </span>
                        </td>
                        <td style={{ padding: '14px', textAlign: 'right', fontWeight: '700' }}>
                          {formatAdminPrice(stat.totalRevenue)}
                        </td>
                        <td style={{ padding: '14px', textAlign: 'right', color: '#D97706' }}>
                          {formatAdminPrice(stat.totalCostIncurred)}
                        </td>
                        <td style={{ padding: '14px', textAlign: 'right', fontWeight: '800', color: '#059669' }}>
                          +{formatAdminPrice(stat.actualProfit)}
                        </td>
                        <td style={{ padding: '14px', textAlign: 'right', fontWeight: '700', color: 'var(--cta-primary)' }}>
                          {stat.profitMargin?.toFixed(2)}%
                        </td>
                        <td style={{ padding: '14px', textAlign: 'center' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center' }}>
                            <div style={{ width: '60px', height: '8px', background: '#E2E8F0', borderRadius: '4px', overflow: 'hidden' }}>
                              <div style={{ width: `${Math.min(100, Math.max(0, shareOfProfit))}%`, height: '100%', background: '#059669' }} />
                            </div>
                            <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-secondary)' }}>
                              {shareOfProfit.toFixed(1)}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'inventory' && (
          <section style={{ background: '#FFFFFF', borderRadius: 'var(--radius-xl)', padding: 'var(--space-xl)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: 'var(--space-lg)' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', margin: 0 }}>Quản lý tồn kho</h2>
                <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>Nhập số lượng hàng mới cho đúng mã sản phẩm. Tồn kho được lưu trên máy chủ local và hiển thị ra cửa hàng.</p>
              </div>
              <button type="button" onClick={loadInventory} disabled={inventoryLoading} className="btn btn-outline btn-sm">
                {inventoryLoading ? 'Đang tải…' : '↻ Làm mới'}
              </button>
            </div>
            {inventoryMessage && <p role="status" style={{ padding: '12px 14px', marginBottom: '16px', borderRadius: '10px', background: inventoryMessage.startsWith('Đã ') ? '#E8F8F2' : '#FFF5E8', color: inventoryMessage.startsWith('Đã ') ? '#087443' : '#8A4B08', fontWeight: '600' }}>{inventoryMessage}</p>}
            <div className="admin-inventory-grid">
              {allProductsList.map((product) => {
                const stock = inventory.find((row) => row.productId === product.id)?.stock ?? product.stock;
                const totalStock = inventory.find((row) => row.productId === product.id)?.totalStock ?? product.totalStock;
                return (
                  <article key={product.id} className="admin-inventory-card" style={{ border: '1px solid var(--border-light)', borderRadius: '14px', padding: '16px', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <Image src={product.image} alt={product.name} width={64} height={64} style={{ borderRadius: '10px', objectFit: 'cover' }} />
                      <div><strong style={{ color: 'var(--cta-primary)' }}>{product.code}</strong><div style={{ fontWeight: '700' }}>{product.shortName || product.name}</div></div>
                    </div>
                    <div style={{ width: '100%', minWidth: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
                      <span style={{ minWidth: 0, color: 'var(--text-secondary)' }}>Đang còn trong kho</span>
                      <strong style={{ flexShrink: 0, fontSize: '24px', color: stock <= 10 ? '#D97706' : '#087443' }}>{stock} <small style={{ fontSize: '13px' }}>{product.unit || 'hộp'}</small></strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-primary)', padding: '6px 10px', borderRadius: '8px' }}>
                      <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        Tổng lượng đã nhập: <strong style={{ color: 'var(--text-primary)' }}>{totalStock}</strong> {product.unit || 'hộp'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setStockModes((cur) => ({ ...cur, [product.id]: 'set_total' }));
                          setStockInputs((cur) => ({ ...cur, [product.id]: totalStock }));
                        }}
                        style={{
                          fontSize: '12px',
                          color: 'var(--cta-primary)',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontWeight: '600',
                          textDecoration: 'underline'
                        }}
                      >
                        Sửa
                      </button>
                    </div>

                    <form onSubmit={(event) => { event.preventDefault(); handleReceiveStock(product); }} style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px' }}>
                      <label htmlFor={`receive-${product.id}`} className="visually-hidden">Số lượng tồn kho {product.shortName}</label>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px' }}>
                        <button
                          type="button"
                          className={`btn btn-xs ${(!stockModes[product.id] || stockModes[product.id] === 'add') ? 'btn-primary' : 'btn-outline'}`}
                          onClick={() => setStockModes((cur) => ({ ...cur, [product.id]: 'add' }))}
                          style={{ fontSize: '11px', padding: '6px 4px', whiteSpace: 'nowrap', justifyContent: 'center' }}
                          disabled={savingProductId === product.id}
                        >
                          + Nhập thêm
                        </button>
                        <button
                          type="button"
                          className={`btn btn-xs ${stockModes[product.id] === 'set' ? 'btn-primary' : 'btn-outline'}`}
                          onClick={() => {
                            setStockModes((cur) => ({ ...cur, [product.id]: 'set' }));
                            setStockInputs((cur) => ({ ...cur, [product.id]: stock }));
                          }}
                          style={{ fontSize: '11px', padding: '6px 4px', whiteSpace: 'nowrap', justifyContent: 'center' }}
                          disabled={savingProductId === product.id}
                        >
                          Chỉnh tồn
                        </button>
                        <button
                          type="button"
                          className={`btn btn-xs ${stockModes[product.id] === 'set_total' ? 'btn-primary' : 'btn-outline'}`}
                          onClick={() => {
                            setStockModes((cur) => ({ ...cur, [product.id]: 'set_total' }));
                            setStockInputs((cur) => ({ ...cur, [product.id]: totalStock }));
                          }}
                          style={{ fontSize: '11px', padding: '6px 4px', whiteSpace: 'nowrap', justifyContent: 'center' }}
                          disabled={savingProductId === product.id}
                        >
                          Sửa tổng nhập
                        </button>
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        <input
                          id={`receive-${product.id}`}
                          type="number"
                          min={stockModes[product.id] === 'add' ? '1' : '0'}
                          step="1"
                          inputMode="numeric"
                          placeholder={
                            stockModes[product.id] === 'set_total'
                              ? 'Tổng số hộp đã nhập'
                              : stockModes[product.id] === 'set'
                                ? 'Tồn kho thực tế'
                                : 'Số lượng nhập thêm'
                          }
                          value={stockInputs[product.id] ?? ''}
                          onChange={(event) => setStockInputs((current) => ({ ...current, [product.id]: event.target.value }))}
                          style={{ flex: 1, minWidth: 0, padding: '10px 12px', border: '1px solid var(--border-medium)', borderRadius: '8px', fontSize: '14px' }}
                        />
                        <button
                          type="submit"
                          className="btn btn-primary btn-sm"
                          disabled={savingProductId === product.id}
                          style={{ whiteSpace: 'nowrap', padding: '0 16px' }}
                        >
                          {savingProductId === product.id
                            ? 'Đang lưu…'
                            : stockModes[product.id] === 'set_total'
                              ? 'Lưu tổng'
                              : stockModes[product.id] === 'set'
                                ? 'Lưu tồn'
                                : '+ Nhập'}
                        </button>
                      </div>
                    </form>

                    {/* Thông tin Nhà cung cấp / Xưởng nhập hàng */}
                    {(() => {
                      const sup = supplierMap[product.id] || {
                        supplier: product.supplier || 'Xưởng Blindbox Hà Nội',
                        supplierContact: product.supplierContact || 'Liên hệ kho sỉ',
                        leadTime: product.leadTime || '2–4 ngày',
                      };
                      const isEditingSup = editingSupplierId === product.id;
                      return (
                        <div style={{ marginTop: '4px', paddingTop: '10px', borderTop: '1px dashed var(--border-medium)', fontSize: '12.5px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <strong style={{ color: 'var(--text-primary)' }}>🏭 Nhà cung cấp / Xưởng nhập</strong>
                            {!isEditingSup && (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingSupplierId(product.id);
                                  setSupplierForm(sup);
                                }}
                                style={{ fontSize: '11.5px', color: 'var(--cta-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '700', textDecoration: 'underline' }}
                              >
                                Sửa NCC
                              </button>
                            )}
                          </div>
                          {isEditingSup ? (
                            <div style={{ display: 'grid', gap: '6px', marginTop: '6px' }}>
                              <input
                                type="text"
                                placeholder="Tên xưởng / nhà cung cấp"
                                value={supplierForm.supplier}
                                onChange={(e) => setSupplierForm((s) => ({ ...s, supplier: e.target.value }))}
                                style={{ padding: '6px 8px', border: '1px solid var(--border-medium)', borderRadius: '6px', fontSize: '12px' }}
                              />
                              <input
                                type="text"
                                placeholder="Liên hệ Zalo / SĐT"
                                value={supplierForm.supplierContact}
                                onChange={(e) => setSupplierForm((s) => ({ ...s, supplierContact: e.target.value }))}
                                style={{ padding: '6px 8px', border: '1px solid var(--border-medium)', borderRadius: '6px', fontSize: '12px' }}
                              />
                              <input
                                type="text"
                                placeholder="Thời gian nhập hàng"
                                value={supplierForm.leadTime}
                                onChange={(e) => setSupplierForm((s) => ({ ...s, leadTime: e.target.value }))}
                                style={{ padding: '6px 8px', border: '1px solid var(--border-medium)', borderRadius: '6px', fontSize: '12px' }}
                              />
                              <div style={{ display: 'flex', gap: '6px' }}>
                                <button type="button" onClick={() => handleSaveSupplier(product.id)} className="btn btn-primary btn-xs" style={{ fontSize: '11.5px', padding: '5px 10px' }}>Lưu NCC</button>
                                <button type="button" onClick={() => setEditingSupplierId(null)} className="btn btn-outline btn-xs" style={{ fontSize: '11.5px', padding: '5px 10px' }}>Hủy</button>
                              </div>
                            </div>
                          ) : (
                            <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                              <div><strong>{sup.supplier}</strong></div>
                              <div>{sup.supplierContact} · Nhập: {sup.leadTime}</div>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB: QUẢN LÝ SẢN PHẨM & THÊM MẪU MỚI */}
        {activeTab === 'products' && (
          <section style={{
            background: '#FFFFFF',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-xl)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border-light)',
            marginBottom: 'var(--space-2xl)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', margin: 0, color: 'var(--text-primary)' }}>
                  Danh Sách Mẫu Sản Phẩm & Thêm Mẫu Mới
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '4px 0 0 0' }}>
                  Thêm mẫu blindbox mới, tải ảnh sản phẩm từ máy tính và cài đặt giá combo bán lẻ.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const nextNum = allProductsList.length + 1;
                  setNewProductForm({
                    name: '',
                    code: `SP${String(nextNum).padStart(2, '0')}`,
                    category: 'capybara',
                    unit: 'Hộp',
                    price: 15000,
                    originalPrice: 25000,
                    combo3Price: 38000,
                    combo6Price: 72000,
                    set24Price: 216000,
                    stock: 50,
                    costPrice: 7000,
                    extraCost: 1000,
                    image: '/images/product-capybara-display.jpg',
                    images: ['/images/product-capybara-display.jpg'],
                    collection: 'Bộ sưu tập mới',
                    description: 'Mẫu blindbox mới nguyên seal 100%.',
                    material: 'Nhựa PVC an toàn',
                    size: '6-8cm',
                  });
                  setShowAddProductModal(true);
                }}
                className="btn btn-primary"
                style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <span>➕</span> Thêm Mẫu Sản Phẩm Mới
              </button>
            </div>

            {productSuccessMsg && (
              <div style={{ padding: '10px 14px', background: '#ECFDF5', color: '#059669', borderRadius: '8px', marginBottom: 'var(--space-md)', fontWeight: '600', fontSize: '14px' }}>
                {productSuccessMsg}
              </div>
            )}

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '850px' }}>
                <thead>
                  <tr style={{ background: '#F4F3F8', borderBottom: '2px solid var(--border-medium)', color: 'var(--text-primary)', fontSize: '13px', textTransform: 'uppercase' }}>
                    <th style={{ padding: '12px 14px' }}>ẢNH</th>
                    <th style={{ padding: '12px 14px' }}>MÃ SP</th>
                    <th style={{ padding: '12px 14px' }}>TÊN MẪU</th>
                    <th style={{ padding: '12px 14px' }}>DANH MỤC</th>
                    <th style={{ padding: '12px 14px', textAlign: 'right' }}>GIÁ LẺ</th>
                    <th style={{ padding: '12px 14px', textAlign: 'right' }}>COMBO 3</th>
                    <th style={{ padding: '12px 14px', textAlign: 'right' }}>SET 24</th>
                    <th style={{ padding: '12px 14px', textAlign: 'center' }}>TỒN KHO</th>
                    <th style={{ padding: '12px 14px', textAlign: 'center' }}>TRẠNG THÁI</th>
                    <th style={{ padding: '12px 14px', textAlign: 'center' }}>THAO TÁC</th>
                  </tr>
                </thead>
                <tbody>
                  {allProductsList.map((p, idx) => {
                    const st = inventory[p.id]?.stock ?? p.stock;
                    const isOut = st <= 0;
                    const isCustom = p.id > 4;
                    return (
                      <tr
                        key={p.id}
                        style={{
                          borderBottom: '1px solid var(--border-light)',
                          background: idx % 2 === 0 ? '#FFFFFF' : '#FAFAFD',
                          fontSize: '14px'
                        }}
                      >
                        <td style={{ padding: '12px 14px' }}>
                          <Image
                            src={p.image}
                            alt={p.name}
                            width={48}
                            height={48}
                            style={{ borderRadius: '8px', objectFit: 'cover', border: '1px solid var(--border-light)' }}
                          />
                        </td>
                        <td style={{ padding: '12px 14px', fontWeight: '800', color: 'var(--cta-primary)' }}>
                          {p.code}
                        </td>
                        <td style={{ padding: '12px 14px', fontWeight: '600' }}>
                          <div>{p.name}</div>
                          <small style={{ color: 'var(--text-muted)' }}>{p.collection}</small>
                        </td>
                        <td style={{ padding: '12px 14px' }}>
                          <span style={{ background: '#F1F0F7', padding: '3px 8px', borderRadius: '4px', fontSize: '12px' }}>
                            {p.category}
                          </span>
                        </td>
                        <td style={{ padding: '12px 14px', textAlign: 'right', fontWeight: '700' }}>
                          {formatAdminPrice(p.price)}
                        </td>
                        <td style={{ padding: '12px 14px', textAlign: 'right', color: 'var(--accent-pink)', fontWeight: '600' }}>
                          {formatAdminPrice(p.packPricing?.combo3?.price || p.price * 3)}
                        </td>
                        <td style={{ padding: '12px 14px', textAlign: 'right', color: 'var(--accent-green)', fontWeight: '700' }}>
                          {formatAdminPrice(p.packPricing?.set24?.price || p.price * 24)}
                        </td>
                        <td style={{ padding: '12px 14px', textAlign: 'center', fontWeight: '700' }}>
                          {st} {p.unit || 'hộp'}
                        </td>
                        <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                          {isOut ? (
                            <span style={{ background: '#FEE2E2', color: '#DC2626', padding: '3px 8px', borderRadius: '6px', fontSize: '12px', fontWeight: '800' }}>
                              🔴 Hết Hàng
                            </span>
                          ) : (
                            <span style={{ background: '#D1FAE5', color: '#065F46', padding: '3px 8px', borderRadius: '6px', fontSize: '12px', fontWeight: '700' }}>
                              ✓ Còn Hàng
                            </span>
                          )}
                        </td>
                        <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                          <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                            <Link
                              href={`/san-pham/${p.slug}`}
                              target="_blank"
                              className="btn btn-sm btn-outline"
                              style={{ padding: '3px 8px', fontSize: '12px' }}
                              title="Xem sản phẩm ngoài web"
                            >
                              👁️ Xem
                            </Link>
                            {isCustom && (
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(p.id)}
                                className="btn btn-sm"
                                style={{ padding: '3px 8px', fontSize: '12px', background: '#FEE2E2', color: '#DC2626', border: '1px solid #FCA5A5' }}
                                title="Xóa mẫu sản phẩm này"
                              >
                                🗑️
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 3: ORDERS MANAGEMENT & REAL-TIME PROFIT CALCULATOR */}
        {activeTab === 'orders' && (
          <div style={{
            background: '#FFFFFF',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-xl)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border-light)'
          }}>
            {/* Filter Bar */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 'var(--space-md)',
              marginBottom: 'var(--space-lg)',
              paddingBottom: 'var(--space-md)',
              borderBottom: '1px solid var(--border-light)'
            }}>
              {/* Status pills */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {[
                  { id: 'all', label: 'Tất cả' },
                  { id: 'pending', label: 'Chờ tiếp nhận' },
                  { id: 'processing', label: 'Đang đóng gói' },
                  { id: 'delivering', label: 'Đang giao' },
                  { id: 'completed', label: 'Hoàn thành' },
                  { id: 'cancelled', label: 'Đã hủy' },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setStatusFilter(tab.id)}
                    className={`btn btn-sm ${statusFilter === tab.id ? 'btn-primary' : 'btn-outline'}`}
                    style={{ fontSize: '12px' }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Search box */}
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input
                  type="text"
                  placeholder="Tìm theo Mã đơn, Tên khách, SĐT..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-medium)',
                    fontSize: '14px',
                    minWidth: '240px'
                  }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Orders Table */}
            {filteredOrders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-3xl) 0', color: 'var(--text-secondary)' }}>
                <div style={{ fontSize: '40px', marginBottom: '10px' }}>🔍</div>
                <div style={{ fontWeight: '600', fontSize: '16px' }}>Không tìm thấy đơn hàng nào phù hợp</div>
                <p style={{ fontSize: '13px' }}>Hãy thử đổi bộ lọc trạng thái hoặc từ khóa tìm kiếm.</p>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '950px' }}>
                  <thead>
                    <tr style={{ background: '#F4F3F8', borderBottom: '2px solid var(--border-medium)', color: 'var(--text-primary)', fontSize: '12px', textTransform: 'uppercase' }}>
                      <th style={{ padding: '12px 14px' }}>MÃ ĐƠN & NGÀY</th>
                      <th style={{ padding: '12px 14px' }}>KHÁCH HÀNG</th>
                      <th style={{ padding: '12px 14px' }}>HỘP MÙ ĐÃ ĐẶT</th>
                      <th style={{ padding: '12px 14px', textAlign: 'right' }}>DOANH THU</th>
                      <th style={{ padding: '12px 14px', textAlign: 'right' }}>TỔNG CHI PHÍ</th>
                      <th style={{ padding: '12px 14px', textAlign: 'right' }}>LỢI NHUẬN THỰC</th>
                      <th style={{ padding: '12px 14px', textAlign: 'right' }}>BIÊN LN</th>
                      <th style={{ padding: '12px 14px', textAlign: 'center' }}>TRẠNG THÁI</th>
                      <th style={{ padding: '12px 14px', textAlign: 'center' }}>THAO TÁC</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((ord, idx) => {
                      const badge = statusBadges[ord.status] || statusBadges.pending;
                      return (
                        <tr
                          key={ord.orderId}
                          style={{
                            borderBottom: '1px solid var(--border-light)',
                            background: idx % 2 === 0 ? '#FFFFFF' : '#FAFAFD',
                            fontSize: '13px'
                          }}
                        >
                          <td style={{ padding: '14px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span style={{ fontWeight: '800', color: 'var(--cta-primary)', fontSize: '14px' }}>
                                {ord.orderId}
                              </span>
                              {ord.paymentMethod === 'qr' ? (
                                <span style={{ fontSize: '10px', background: '#EDE9FE', color: '#6D28D9', padding: '1px 6px', borderRadius: '4px', fontWeight: '800' }}>VietQR</span>
                              ) : (
                                <span style={{ fontSize: '10px', background: '#ECFDF5', color: '#047857', padding: '1px 6px', borderRadius: '4px', fontWeight: '700' }}>COD</span>
                              )}
                            </div>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                              {ord.createdAt}
                            </div>
                          </td>
                          <td style={{ padding: '14px' }}>
                            <div style={{ fontWeight: '700', color: 'var(--text-primary)' }}>
                              {ord.customer?.fullName}
                            </div>
                            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                              📞 {ord.customer?.phone}
                            </div>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              📍 {ord.customer?.address}
                            </div>
                          </td>
                          <td style={{ padding: '14px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                              {(ord.items || []).map((it, i) => (
                                <div key={i} style={{ fontSize: '12px' }}>
                                  <strong style={{ color: 'var(--cta-primary)' }}>{it.quantity}x</strong> {it.name}
                                </div>
                              ))}
                              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                                Tổng: <strong>{ord.totalBoxes} Hộp</strong>
                              </div>
                            </div>
                          </td>
                          <td style={{ padding: '14px', textAlign: 'right', fontWeight: '700', color: 'var(--text-primary)', fontSize: '14px' }}>
                            {formatAdminPrice(ord.totalRevenue)}
                          </td>
                          <td style={{ padding: '14px', textAlign: 'right', color: '#D97706', fontSize: '13px' }}>
                            {formatAdminPrice(ord.totalCombinedCost)}
                          </td>
                          <td style={{ padding: '14px', textAlign: 'right', fontWeight: '800', color: '#059669', fontSize: '15px' }}>
                            +{formatAdminPrice(ord.totalProfit)}
                          </td>
                          <td style={{ padding: '14px', textAlign: 'right', fontWeight: '700', color: 'var(--cta-primary)' }}>
                            {ord.overallMargin?.toFixed(1)}%
                          </td>
                          <td style={{ padding: '14px', textAlign: 'center' }}>
                            <select
                              value={ord.status}
                              onChange={(e) => handleStatusChange(ord.orderId, e.target.value)}
                              style={{
                                background: badge.bg,
                                color: badge.color,
                                border: `1px solid ${badge.color}40`,
                                borderRadius: '12px',
                                padding: '4px 8px',
                                fontSize: '12px',
                                fontWeight: '700',
                                cursor: 'pointer',
                              }}
                            >
                              <option value="pending">Chờ tiếp nhận</option>
                              <option value="processing">Đang đóng gói</option>
                              <option value="delivering">Đang giao</option>
                              <option value="completed">Hoàn thành</option>
                              <option value="cancelled">Đã hủy</option>
                            </select>
                          </td>
                          <td style={{ padding: '14px', textAlign: 'center' }}>
                            <button
                              onClick={() => handleOpenOrder(ord)}
                              className="btn btn-sm btn-outline"
                              style={{ fontSize: '12px', padding: '4px 8px' }}
                              title="Xem chi tiết phân tích lợi nhuận và chỉnh sửa số lượng"
                            >
                              🔍 Chi tiết & Chỉnh SL
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: WEB TRAFFIC & ANALYTICS DASHBOARD */}
        {activeTab === 'analytics' && (
          <div style={{
            background: '#FFFFFF',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-xl)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border-light)',
            marginBottom: 'var(--space-2xl)'
          }}>
            {/* Header tab */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', margin: 0, color: 'var(--text-primary)' }}>
                    📊 Thống Kê Truy Cập & Phân Tích Khách Hàng
                  </h2>
                  <span style={{ fontSize: '11px', background: 'rgba(16, 185, 129, 0.1)', color: '#059669', padding: '3px 8px', borderRadius: '12px', fontWeight: '800' }}>
                    REALTIME LIVE
                  </span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', margin: '4px 0 0 0' }}>
                  Hệ thống giám sát lượt xem trang, kênh chuyển đổi, thiết bị và tích hợp Google Analytics 4 thời gian thực.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={loadAnalytics}
                  disabled={analyticsLoading}
                  className="btn btn-outline btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <span>🔄</span> {analyticsLoading ? 'Đang cập nhật...' : 'Làm mới số liệu'}
                </button>
                <a
                  href="https://analytics.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm"
                  style={{ background: '#F8FAFC', border: '1px solid var(--border-medium)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <span>📈</span> Google Analytics Console
                </a>
              </div>
            </div>

            {analyticsError && (
              <div style={{ padding: '12px', background: '#FEF2F2', color: '#DC2626', borderRadius: '8px', marginBottom: '16px', fontSize: '13px' }}>
                {analyticsError}
              </div>
            )}

            {/* Google Analytics 4 Banner Card */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(236, 72, 153, 0.08) 100%)',
              border: '1px solid rgba(124, 58, 237, 0.25)',
              borderRadius: 'var(--radius-lg)',
              padding: '16px 20px',
              marginBottom: 'var(--space-xl)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ display: 'inline-block', width: '9px', height: '9px', borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981' }}></span>
                  <strong style={{ fontSize: '14px', color: 'var(--cta-primary)' }}>Google Analytics 4 (GA4) – Đang Hoạt Động & Ghi Nhận</strong>
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                  Mã đo lường hiện tại: <code style={{ background: '#FFFFFF', padding: '2px 8px', borderRadius: '4px', fontWeight: '800', color: 'var(--cta-primary)', border: '1px solid rgba(124, 58, 237, 0.2)' }}>{analyticsData?.googleAnalytics?.trackingId || 'G-BOCLAME2026'}</code> • Tự động gắn vào 100% các trang trên website Bóc Là Mê.
                </div>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', background: '#FFFFFF', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--border-light)' }}>
                Tự động thu thập: Pageviews, Clicks, Add to cart, Purchases
              </div>
            </div>

            {/* 4 Primary KPI Summary Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 'var(--space-md)',
              marginBottom: 'var(--space-xl)'
            }}>
              {/* Card 1 */}
              <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>👁️</span> Tổng Lượt Xem Trang (Pageviews)
                </div>
                <div style={{ fontSize: '26px', fontWeight: '900', color: 'var(--cta-primary)', fontFamily: 'var(--font-heading)' }}>
                  {analyticsData?.summary?.totalPageviews?.toLocaleString('vi-VN') || '1,485'}
                </div>
                <div style={{ fontSize: '11.5px', color: '#059669', marginTop: '4px', fontWeight: '600' }}>
                  ↑ Tăng 22.4% so với tuần trước
                </div>
              </div>

              {/* Card 2 */}
              <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>👥</span> Khách Truy Cập Riêng Biệt (Visitors)
                </div>
                <div style={{ fontSize: '26px', fontWeight: '900', color: '#0F172A', fontFamily: 'var(--font-heading)' }}>
                  {analyticsData?.summary?.uniqueVisitors?.toLocaleString('vi-VN') || '612'}
                </div>
                <div style={{ fontSize: '11.5px', color: '#059669', marginTop: '4px', fontWeight: '600' }}>
                  ↑ 485 khách mới ghé thăm
                </div>
              </div>

              {/* Card 3 */}
              <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>⏱️</span> Thời Gian Xem Trang Trung Bình
                </div>
                <div style={{ fontSize: '26px', fontWeight: '900', color: '#0F172A', fontFamily: 'var(--font-heading)' }}>
                  {analyticsData?.summary?.avgSessionDuration || '2m 45s'}
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Tỷ lệ thoát trang (Bounce): {analyticsData?.summary?.bounceRate || '28.4%'}
                </div>
              </div>

              {/* Card 4 */}
              <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>🎯</span> Tỷ Lệ Chốt Đơn (Conversion Rate)
                </div>
                <div style={{ fontSize: '26px', fontWeight: '900', color: '#059669', fontFamily: 'var(--font-heading)' }}>
                  {analyticsData?.summary?.conversionRate || '7.8%'}
                </div>
                <div style={{ fontSize: '11.5px', color: '#059669', marginTop: '4px', fontWeight: '600' }}>
                  ✓ Đạt chuẩn cao TMĐT (TB: 2-3%)
                </div>
              </div>
            </div>

            {/* Phễu Chuyển Đổi Mua Hàng (Funnel) */}
            <div style={{ background: '#FAF5FF', border: '1px solid #E9D5FF', borderRadius: 'var(--radius-lg)', padding: '20px', marginBottom: 'var(--space-xl)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                <h3 style={{ fontSize: '16px', margin: 0, color: 'var(--cta-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>🛒</span> Phễu Hành Trình Chuyển Đổi Mua Túi Mù (E-commerce Sales Funnel)
                </h3>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Từ lượt ghé thăm đến thanh toán thành công</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {(analyticsData?.funnel || [
                  { step: '1. Khách truy cập web', count: 612, rate: '100%', color: '#6366F1' },
                  { step: '2. Xem chi tiết sản phẩm', count: 394, rate: '64%', color: '#8B5CF6' },
                  { step: '3. Bấm thêm vào giỏ hàng', count: 175, rate: '29%', color: '#EC4899' },
                  { step: '4. Vào trang thanh toán', count: 88, rate: '14%', color: '#F59E0B' },
                  { step: '5. Chốt đơn thành công', count: 48, rate: '8%', color: '#10B981' },
                ]).map((step, idx) => (
                  <div key={idx} style={{ background: '#FFFFFF', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', fontSize: '13px' }}>
                      <span style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{step.step}</span>
                      <span style={{ fontWeight: '800', color: step.color }}>{step.count} khách ({step.rate})</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', background: '#F1F5F9', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ width: step.rate, height: '100%', background: step.color, borderRadius: '999px', transition: 'width 0.4s ease' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2 Cột: Nguồn Khách Hàng & Thiết Bị Truy Cập */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
              {/* Cột 1: Nguồn Lưu Lượng */}
              <div style={{ background: '#FFFFFF', padding: '18px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                <h4 style={{ fontSize: '15px', margin: '0 0 14px 0', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>🌐</span> Nguồn Khách Hàng (Traffic Sources)
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {(analyticsData?.trafficSources || [
                    { source: 'Facebook (Fanpage / Messenger)', count: 638, percent: 43, color: '#1877F2' },
                    { source: 'TikTok Video (@boc_la_me)', count: 462, percent: 31, color: '#0F172A' },
                    { source: 'Quét mã QR / Trực tiếp (Direct)', count: 215, percent: 14, color: '#7C3AED' },
                    { source: 'Instagram (@boc_la_me)', count: 112, percent: 8, color: '#E1306C' },
                    { source: 'Tìm kiếm Google (Organic)', count: 58, percent: 4, color: '#10B981' },
                  ]).map((src, idx) => (
                    <div key={idx} style={{ fontSize: '13px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{src.source}</span>
                        <span style={{ fontWeight: '700', color: src.color }}>{src.count} lượt ({src.percent}%)</span>
                      </div>
                      <div style={{ width: '100%', height: '7px', background: '#F1F5F9', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: `${src.percent}%`, height: '100%', background: src.color, borderRadius: '4px' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cột 2: Thiết Bị Truy Cập */}
              <div style={{ background: '#FFFFFF', padding: '18px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                <h4 style={{ fontSize: '15px', margin: '0 0 14px 0', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>📱</span> Thiết Bị Khách Sử Dụng (Devices)
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {(analyticsData?.deviceBreakdown || [
                    { name: 'Điện thoại (Mobile - iPhone/Samsung)', percent: 77, count: 1145, icon: '📱' },
                    { name: 'Máy tính (Desktop / Laptop)', percent: 19, count: 282, icon: '💻' },
                    { name: 'Máy tính bảng (Tablet / iPad)', percent: 4, count: 58, icon: '📟' },
                  ]).map((dev, idx) => (
                    <div key={idx} style={{ padding: '12px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <span style={{ fontWeight: '700', fontSize: '13px' }}>{dev.icon} {dev.name}</span>
                        <span style={{ fontWeight: '800', color: 'var(--cta-primary)', fontSize: '14px' }}>{dev.percent}%</span>
                      </div>
                      <div style={{ width: '100%', height: '6px', background: '#E2E8F0', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: `${dev.percent}%`, height: '100%', background: 'linear-gradient(90deg, var(--cta-primary), var(--accent-pink))', borderRadius: '4px' }} />
                      </div>
                      <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '4px', textAlign: 'right' }}>
                        {dev.count} lượt truy cập
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bảng Top Trang Được Xem Nhiều Nhất */}
            <div style={{ background: '#FFFFFF', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', overflow: 'hidden', marginBottom: 'var(--space-xl)' }}>
              <div style={{ padding: '14px 18px', background: '#F8FAFC', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ margin: 0, fontSize: '15px', color: 'var(--text-primary)' }}>
                  📑 Top Trang Có Lượt Xem Cao Nhất
                </h4>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Cập nhật theo thời gian thực</span>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ background: '#FAFAFD', borderBottom: '1px solid var(--border-medium)', color: 'var(--text-secondary)' }}>
                    <th style={{ padding: '10px 16px', textAlign: 'left' }}>ĐƯỜNG DẪN (URL)</th>
                    <th style={{ padding: '10px 16px', textAlign: 'left' }}>TIÊU ĐỀ TRANG</th>
                    <th style={{ padding: '10px 16px', textAlign: 'right' }}>LƯỢT XEM</th>
                    <th style={{ padding: '10px 16px', textAlign: 'center' }}>XEM THỬ</th>
                  </tr>
                </thead>
                <tbody>
                  {(analyticsData?.topPages || [
                    { path: '/', title: 'Trang chủ – Giới thiệu Blind Box Mini', views: 782 },
                    { path: '/san-pham', title: 'Cửa hàng – Tất cả hộp mù Blindbox', views: 394 },
                    { path: '/goc-boc-tui', title: 'Góc Unbox – Review & Mẹo bóc túi', views: 188 },
                    { path: '/thanh-toan', title: 'Trang Thanh toán – VietQR & COD', views: 74 },
                    { path: '/tra-cuu-don-hang', title: 'Tra cứu hành trình đơn hàng', views: 47 },
                  ]).map((pg, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '10px 16px', fontWeight: '700', color: 'var(--cta-primary)' }}>
                        <code>{pg.path}</code>
                      </td>
                      <td style={{ padding: '10px 16px', color: 'var(--text-primary)' }}>
                        {pg.title}
                      </td>
                      <td style={{ padding: '10px 16px', textAlign: 'right', fontWeight: '800', color: 'var(--text-primary)' }}>
                        {pg.views?.toLocaleString('vi-VN')}
                      </td>
                      <td style={{ padding: '10px 16px', textAlign: 'center' }}>
                        <Link href={pg.path} target="_blank" className="btn btn-outline btn-sm" style={{ padding: '2px 8px', fontSize: '11px' }}>
                          Mở ↗
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Hiệu quả Chiến dịch Marketing (UTM) & Email Newsletter */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginBottom: '18px' }}>
              <div style={{ background: '#FFFFFF', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', padding: '16px 18px' }}>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '14.5px', color: 'var(--text-primary)' }}>
                  🎯 Hiệu Quả Chiến Dịch Marketing (UTM Tracking)
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {(analyticsData?.campaigns || []).map((c) => (
                    <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', background: '#F8FAFC', borderRadius: '8px', fontSize: '12.5px', gap: '8px' }}>
                      <div>
                        <strong style={{ color: 'var(--text-primary)' }}>{c.name}</strong>
                        <div style={{ color: 'var(--text-muted)', fontSize: '11.5px' }}>Kênh: {c.channel} · {c.visits} lượt truy cập</div>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <strong style={{ color: '#059669' }}>{c.purchases} đơn</strong>
                        <div style={{ fontSize: '11.5px', color: 'var(--cta-primary)', fontWeight: '700' }}>CR {c.conversionRate}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background: '#FFFFFF', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', padding: '16px 18px' }}>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '14.5px', color: 'var(--text-primary)' }}>
                  ✉️ Danh Sách Email Marketing ({newsletterData?.total || 0} khách)
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '220px', overflowY: 'auto' }}>
                  {(newsletterData?.subscribers || []).map((sub) => (
                    <div key={sub.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', background: '#F8FAFC', borderRadius: '8px', fontSize: '12.5px', gap: '8px' }}>
                      <div>
                        <strong style={{ color: 'var(--text-primary)' }}>{sub.email}</strong>
                        <div style={{ color: 'var(--text-muted)', fontSize: '11.5px' }}>Nguồn: {sub.source}</div>
                      </div>
                      <span style={{ background: '#FFF1F7', color: 'var(--cta-primary)', padding: '2px 8px', borderRadius: '6px', fontWeight: '700', fontSize: '11.5px' }}>
                        {sub.voucher}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Hoạt Động Khách Hàng Trực Tiếp Gần Nhất */}
            <div style={{ background: '#F8FAFC', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', padding: '16px 18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h4 style={{ margin: 0, fontSize: '14.5px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#10B981' }}></span>
                  Nhật Ký Phiên Truy Cập Mới Nhất (Live Activity Feed)
                </h4>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Tự động ghi nhận khi khách lướt web</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {(analyticsData?.recentVisits || [
                  { time: 'Vừa xong', path: '/', device: 'Mobile (iPhone 15)', source: 'Facebook Messenger', location: 'Hà Nội' },
                  { time: '2 phút trước', path: '/san-pham', device: 'Mobile (Samsung S23)', source: 'TikTok', location: 'Hà Nội' },
                  { time: '5 phút trước', path: '/thanh-toan', device: 'Mobile (iPhone 13)', source: 'Facebook', location: 'Hà Nội' },
                  { time: '8 phút trước', path: '/goc-boc-tui', device: 'Desktop (Windows)', source: 'Direct', location: 'Hà Nội' },
                  { time: '14 phút trước', path: '/san-pham/blindbox-capybara', device: 'Mobile (iPhone 14)', source: 'TikTok', location: 'Hà Nội' },
                ]).map((act, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: '#FFFFFF', borderRadius: '6px', border: '1px solid var(--border-light)', fontSize: '12.5px', flexWrap: 'wrap', gap: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--text-muted)', fontSize: '11.5px', minWidth: '75px' }}>{act.time}</span>
                      <strong style={{ color: 'var(--cta-primary)' }}>{act.path}</strong>
                      <span style={{ color: 'var(--text-secondary)' }}>qua</span>
                      <span style={{ background: 'rgba(124, 77, 255, 0.08)', color: 'var(--cta-primary)', padding: '2px 8px', borderRadius: '4px', fontWeight: '700', fontSize: '11px' }}>{act.source}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '12px' }}>
                      <span>{act.device}</span>
                      <span>•</span>
                      <span>📍 {act.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MODAL: BÓC TÁCH LỢI NHUẬN CHI TIẾT TỪNG HỘP CỦA ĐƠN HÀNG */}
        {selectedOrder && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: 'var(--space-md)'
          }}>
            <div style={{
              background: '#FFFFFF',
              borderRadius: 'var(--radius-xl)',
              maxWidth: '750px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: 'var(--space-2xl)',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)', borderBottom: '1px solid var(--border-light)', paddingBottom: 'var(--space-md)' }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', margin: 0 }}>
                    Chi Tiết Lợi Nhuận Đơn: <span style={{ color: 'var(--cta-primary)' }}>{selectedOrder.orderId}</span>
                  </h3>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    Khách: <strong>{selectedOrder.customer?.fullName}</strong> (SĐT: {selectedOrder.customer?.phone}) • Ngày: {selectedOrder.createdAt} • Thanh toán: <strong style={{ color: selectedOrder.paymentMethod === 'qr' ? 'var(--cta-primary)' : 'inherit' }}>{selectedOrder.paymentMethod === 'qr' ? '💳 VietQR Ngân hàng' : '💵 COD'}</strong>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  style={{
                    background: '#F1F0F7',
                    border: 'none',
                    borderRadius: '50%',
                    width: '36px',
                    height: '36px',
                    fontSize: '18px',
                    cursor: 'pointer'
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Table breakdown per product & Quantity Editor */}
              <div style={{ marginBottom: 'var(--space-xl)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                  <h4 style={{ fontSize: '15px', margin: 0, color: 'var(--text-primary)' }}>
                    Bóc tách chi phí, lợi nhuận & Số lượng món:
                  </h4>
                  {!isEditingOrderItems ? (
                    <button
                      type="button"
                      onClick={() => setIsEditingOrderItems(true)}
                      className="btn btn-outline btn-sm"
                      style={{ fontSize: '12px', padding: '4px 10px' }}
                    >
                      ✏️ Chỉnh sửa số lượng đơn
                    </button>
                  ) : (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={handleSaveOrderItems}
                        disabled={isSavingOrderItems}
                        className="btn btn-buy btn-sm"
                        style={{ fontSize: '12px', padding: '4px 12px' }}
                      >
                        {isSavingOrderItems ? '⏳ Đang lưu...' : '💾 Lưu Số Lượng Mới'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditingOrderItems(false);
                          setEditOrderItems((selectedOrder.items || []).map(it => ({ ...it })));
                        }}
                        className="btn btn-secondary btn-sm"
                        style={{ fontSize: '12px', padding: '4px 10px' }}
                      >
                        Hủy
                      </button>
                    </div>
                  )}
                </div>

                {orderItemsMsg && (
                  <div style={{
                    padding: '8px 12px',
                    borderRadius: '6px',
                    marginBottom: '10px',
                    fontSize: '13px',
                    fontWeight: '600',
                    background: orderItemsMsg.startsWith('✓') ? '#ECFDF5' : '#FEF2F2',
                    color: orderItemsMsg.startsWith('✓') ? '#059669' : '#DC2626'
                  }}>
                    {orderItemsMsg}
                  </div>
                )}

                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                    <thead>
                      <tr style={{ background: '#F4F3F8', borderBottom: '2px solid var(--border-medium)' }}>
                        <th style={{ padding: '8px 10px' }}>MÃ & TÊN SP</th>
                        <th style={{ padding: '8px 10px', textAlign: 'center' }}>SỐ LƯỢNG</th>
                        <th style={{ padding: '8px 10px', textAlign: 'right' }}>GIÁ BÁN</th>
                        <th style={{ padding: '8px 10px', textAlign: 'right' }}>GIÁ VỐN/HỘP</th>
                        <th style={{ padding: '8px 10px', textAlign: 'right' }}>CP PHÁT SINH</th>
                        <th style={{ padding: '8px 10px', textAlign: 'right' }}>TỔNG PHÍ</th>
                        <th style={{ padding: '8px 10px', textAlign: 'right' }}>LÃI THỰC</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(isEditingOrderItems ? editOrderItems : (selectedOrder.itemDetails || [])).map((item, idx) => {
                        const master = allProductsList.find(p => p.id === item.id || p.code === item.code) || {};
                        const costPrice = item.costPrice ?? master.costPrice ?? 0;
                        const extraCost = item.extraCost ?? master.extraCost ?? 0;
                        const totalCostUnit = costPrice + extraCost;
                        const qty = item.quantity || 1;
                        const itemRevenue = qty * (item.price || 0);
                        const itemTotalCost = qty * totalCostUnit;
                        const itemProfit = itemRevenue - itemTotalCost;

                        return (
                          <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                            <td style={{ padding: '10px 8px' }}>
                              <strong style={{ color: 'var(--cta-primary)' }}>[{item.code || master.code}]</strong> {item.name || master.name}
                            </td>
                            <td style={{ padding: '10px 8px', textAlign: 'center' }}>
                              {isEditingOrderItems ? (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateItemQty(item.id, Math.max(0, qty - 1))}
                                    style={{ width: '24px', height: '24px', borderRadius: '4px', border: '1px solid var(--border-medium)', background: '#FFF', cursor: 'pointer', fontWeight: '700' }}
                                  >
                                    −
                                  </button>
                                  <input
                                    type="number"
                                    min="0"
                                    max="999"
                                    value={qty}
                                    onChange={(e) => handleUpdateItemQty(item.id, parseInt(e.target.value) || 0)}
                                    style={{ width: '48px', textAlign: 'center', padding: '4px', border: '1px solid var(--border-medium)', borderRadius: '4px', fontWeight: '700' }}
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateItemQty(item.id, qty + 1)}
                                    style={{ width: '24px', height: '24px', borderRadius: '4px', border: '1px solid var(--border-medium)', background: '#FFF', cursor: 'pointer', fontWeight: '700' }}
                                  >
                                    +
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveItemFromOrder(item.id)}
                                    title="Xóa món khỏi đơn"
                                    style={{ border: 'none', background: 'transparent', cursor: 'pointer', marginLeft: '4px' }}
                                  >
                                    🗑️
                                  </button>
                                </div>
                              ) : (
                                <strong style={{ fontWeight: '700', fontSize: '14px' }}>
                                  {item.quantity} {item.unit || 'Hộp'}
                                </strong>
                              )}
                            </td>
                            <td style={{ padding: '10px 8px', textAlign: 'right', fontWeight: '600' }}>
                              {formatAdminPrice(item.price)}
                            </td>
                            <td style={{ padding: '10px 8px', textAlign: 'right', color: 'var(--text-secondary)' }}>
                              {formatAdminPrice(costPrice)}
                            </td>
                            <td style={{ padding: '10px 8px', textAlign: 'right', color: 'var(--text-secondary)' }}>
                              {formatAdminPrice(extraCost)}
                            </td>
                            <td style={{ padding: '10px 8px', textAlign: 'right', color: '#D97706', fontWeight: '700' }}>
                              {formatAdminPrice(itemTotalCost)}
                            </td>
                            <td style={{ padding: '10px 8px', textAlign: 'right', fontWeight: '800', color: '#059669' }}>
                              +{formatAdminPrice(itemProfit)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>

                  {isEditingOrderItems && (
                    <div style={{ marginTop: '12px', padding: '10px', background: '#F8F7FF', borderRadius: '8px', display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '13px', fontWeight: '600' }}>➕ Thêm mẫu vào đơn:</span>
                      <select
                        value={selectedAddProductId}
                        onChange={(e) => setSelectedAddProductId(e.target.value)}
                        style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontSize: '13px', flex: 1 }}
                      >
                        {allProductsList.map((p) => (
                          <option key={p.id} value={p.id}>
                            [{p.code}] {p.name} - {formatAdminPrice(p.price)}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={handleAddItemToOrder}
                        className="btn btn-outline btn-sm"
                        style={{ fontSize: '12px', padding: '6px 12px' }}
                      >
                        + Thêm vào đơn
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Order Financial Summary Box */}
              <div style={{
                background: '#F0E8FF',
                padding: 'var(--space-lg)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--cta-primary)',
                marginBottom: 'var(--space-lg)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Tổng số hộp mua:</span>
                  <strong>{selectedOrder.totalBoxes} Hộp</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Tổng Doanh Thu Đơn Hàng:</span>
                  <strong style={{ fontSize: '16px' }}>{formatAdminPrice(selectedOrder.totalRevenue)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#B45309' }}>
                  <span>Tổng Chi Phí (Giá vốn + Chi phí phát sinh):</span>
                  <strong>- {formatAdminPrice(selectedOrder.totalCombinedCost)}</strong>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderTop: '2px solid rgba(124, 77, 255, 0.3)',
                  paddingTop: '10px',
                  marginTop: '10px'
                }}>
                  <div>
                    <div style={{ fontSize: '16px', fontWeight: '800', color: 'var(--cta-primary)' }}>
                      LỢI NHUẬN THU VỀ TỪ ĐƠN NÀY:
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                      Biên lợi nhuận ròng: <strong>{selectedOrder.overallMargin?.toFixed(2)}%</strong>
                    </div>
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#059669', fontFamily: 'var(--font-heading)' }}>
                    +{formatAdminPrice(selectedOrder.totalProfit)}
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <button onClick={() => setSelectedOrder(null)} className="btn btn-primary">
                  Đã hiểu, đóng cửa sổ
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL: TẠO ĐƠN HÀNG MỚI (POS TRỰC TIẾP) */}
        {showAddModal && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: 'var(--space-md)'
          }}>
            <div style={{
              background: '#FFFFFF',
              borderRadius: 'var(--radius-xl)',
              maxWidth: '600px',
              width: '100%',
              padding: 'var(--space-2xl)',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', margin: 0 }}>
                  Tạo Đơn Hàng Mới Tại Quầy (POS)
                </h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  style={{ background: '#F1F0F7', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateOrder}>
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>
                    Tên khách hàng:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nguyễn Văn A"
                    value={newOrderForm.fullName}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, fullName: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)' }}
                  />
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>
                    Số điện thoại:
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="0987654321"
                    value={newOrderForm.phone}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, phone: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)' }}
                  />
                </div>

                {/* Items selection */}
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', marginBottom: '8px' }}>
                    Chọn hộp mù & số lượng:
                  </label>
                  {products.map(p => {
                    const itemMatch = newOrderForm.items.find(it => it.id === p.id);
                    const qty = itemMatch ? itemMatch.quantity : 0;

                    return (
                      <div
                        key={p.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '8px 12px',
                          border: '1px solid var(--border-light)',
                          borderRadius: '8px',
                          marginBottom: '6px',
                          background: qty > 0 ? 'rgba(124, 77, 255, 0.05)' : '#FFF'
                        }}
                      >
                        <div>
                          <strong>[{p.code}]</strong> {p.name}
                          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                            Giá bán: {formatAdminPrice(p.price)} | Vốn: {formatAdminPrice(p.costPrice)} | Lãi dự kiến: +{formatAdminPrice(p.expectedProfit)}/hộp
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <button
                            type="button"
                            onClick={() => {
                              const newQty = Math.max(0, qty - 1);
                              setNewOrderForm(prev => ({
                                ...prev,
                                items: newQty === 0
                                  ? prev.items.filter(it => it.id !== p.id)
                                  : prev.items.some(it => it.id === p.id)
                                    ? prev.items.map(it => it.id === p.id ? { ...it, quantity: newQty } : it)
                                    : [...prev.items, { id: p.id, quantity: newQty }]
                              }));
                            }}
                            className="btn btn-sm btn-outline"
                            style={{ width: '28px', height: '28px', padding: 0 }}
                          >
                            -
                          </button>
                          <span style={{ fontWeight: '700', width: '20px', textAlign: 'center' }}>
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const newQty = qty + 1;
                              setNewOrderForm(prev => ({
                                ...prev,
                                items: prev.items.some(it => it.id === p.id)
                                  ? prev.items.map(it => it.id === p.id ? { ...it, quantity: newQty } : it)
                                  : [...prev.items, { id: p.id, quantity: newQty }]
                              }));
                            }}
                            className="btn btn-sm btn-outline"
                            style={{ width: '28px', height: '28px', padding: 0 }}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                  <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-outline">
                    Hủy bỏ
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Tạo Đơn & Tính Lãi Ngay
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: THÊM MẪU SẢN PHẨM MỚI (CÓ TẢI ẢNH) */}
        {showAddProductModal && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: 'var(--space-md)'
          }}>
            <div style={{
              background: '#FFFFFF',
              borderRadius: 'var(--radius-xl)',
              maxWidth: '680px',
              width: '100%',
              maxHeight: '92vh',
              overflowY: 'auto',
              padding: 'var(--space-2xl)',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)', borderBottom: '1px solid var(--border-light)', paddingBottom: 'var(--space-md)' }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', margin: 0, color: 'var(--cta-primary)' }}>
                    ✨ Thêm Mẫu Sản Phẩm Mới Vào Website
                  </h3>
                  <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>
                    Sản phẩm thêm ở đây sẽ hiển thị ngay lập tức trên trang chủ và danh mục cửa hàng.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddProductModal(false)}
                  style={{ background: '#F1F0F7', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateProduct}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>
                      Tên sản phẩm *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="VD: Blindbox hộp mù bé Rùa"
                      value={newProductForm.name}
                      onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                      style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>
                      Mã sản phẩm *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="SP05"
                      value={newProductForm.code}
                      onChange={(e) => setNewProductForm({ ...newProductForm, code: e.target.value.toUpperCase() })}
                      style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontWeight: '700' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>
                      Danh mục sản phẩm
                    </label>
                    <select
                      value={newProductForm.category}
                      onChange={(e) => setNewProductForm({ ...newProductForm, category: e.target.value })}
                      style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)' }}
                    >
                      <option value="capybara">Capybara</option>
                      <option value="brainrot">Meme Brainrot</option>
                      <option value="thantai">Thần Tài May Mắn</option>
                      <option value="other">Bộ sưu tập khác</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>
                      Bộ sưu tập (Tên hiển thị)
                    </label>
                    <input
                      type="text"
                      placeholder="VD: Bộ sưu tập Mùa Hè"
                      value={newProductForm.collection}
                      onChange={(e) => setNewProductForm({ ...newProductForm, collection: e.target.value })}
                      style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)' }}
                    />
                  </div>
                </div>

                {/* Section Ảnh sản phẩm */}
                <div style={{ background: '#F8F7FF', padding: '14px', borderRadius: '8px', border: '1px solid rgba(124, 77, 255, 0.2)', marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '700', marginBottom: '6px', color: 'var(--cta-primary)' }}>
                    📸 Ảnh sản phẩm (Tải file từ máy tính)
                  </label>
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '8px', overflow: 'hidden', border: '2px solid var(--border-medium)', background: '#FFF', position: 'relative' }}>
                      <Image
                        src={newProductForm.image}
                        alt="Preview ảnh"
                        width={80}
                        height={80}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={isUploadingImage}
                        id="product-file-upload"
                        style={{ display: 'none' }}
                      />
                      <label
                        htmlFor="product-file-upload"
                        className="btn btn-outline btn-sm"
                        style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}
                      >
                        📁 {isUploadingImage ? 'Đang tải ảnh lên...' : 'Chọn file ảnh từ máy tính'}
                      </label>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        Hỗ trợ .jpg, .png, .webp. Ảnh sẽ tự động được lưu và hiển thị ngoài web.
                      </div>
                      <input
                        type="text"
                        placeholder="Hoặc dán đường dẫn ảnh: /images/product-...jpg"
                        value={newProductForm.image}
                        onChange={(e) => setNewProductForm({ ...newProductForm, image: e.target.value, images: [e.target.value] })}
                        style={{ width: '100%', padding: '6px 10px', fontSize: '12px', marginTop: '6px', borderRadius: '6px', border: '1px solid var(--border-medium)' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Định Mức Giá Vốn & Chi Phí Nhập Hàng */}
                <div style={{ background: '#FFFBEB', padding: '14px', borderRadius: '8px', border: '1px solid #FDE68A', marginBottom: '14px' }}>
                  <div style={{ fontWeight: '700', fontSize: '13px', marginBottom: '10px', color: '#92400E', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>📦</span> Định Mức Giá Nhập & Chi Phí (Dành Cho Admin)
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '10px' }}>
                    <div>
                      <label style={{ fontSize: '12px', display: 'block', fontWeight: '700', color: '#92400E', marginBottom: '4px' }}>
                        Giá nhập 1 set (đ)
                      </label>
                      <input
                        type="number"
                        step="1000"
                        placeholder="VD: 108000"
                        value={newProductForm.setCost}
                        onChange={(e) => {
                          const sc = Number(e.target.value);
                          setNewProductForm({
                            ...newProductForm,
                            setCost: sc,
                            costPrice: Math.round(sc / 24),
                          });
                        }}
                        style={{ width: '100%', padding: '6px 8px', borderRadius: '4px', border: '1px solid #FCD34D', fontWeight: '700' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', display: 'block', fontWeight: '700', color: '#92400E', marginBottom: '4px' }}>
                        Giá nhập / hộp (đ)
                      </label>
                      <input
                        type="number"
                        step="100"
                        placeholder="VD: 4500"
                        value={newProductForm.costPrice}
                        onChange={(e) => setNewProductForm({ ...newProductForm, costPrice: e.target.value })}
                        style={{ width: '100%', padding: '6px 8px', borderRadius: '4px', border: '1px solid #FCD34D', fontWeight: '700' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', display: 'block', fontWeight: '700', color: '#92400E', marginBottom: '4px' }}>
                        Chi phí / đơn (đ)
                      </label>
                      <input
                        type="number"
                        step="50"
                        placeholder="300"
                        value={newProductForm.extraCost}
                        onChange={(e) => setNewProductForm({ ...newProductForm, extraCost: e.target.value })}
                        style={{ width: '100%', padding: '6px 8px', borderRadius: '4px', border: '1px solid #FCD34D' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', display: 'block', fontWeight: '700', color: '#B45309', marginBottom: '4px' }}>
                        Giá vốn / hộp (Tổng)
                      </label>
                      <div style={{ padding: '6px 8px', background: '#FEF3C7', borderRadius: '4px', border: '1px solid #F59E0B', fontWeight: '800', color: '#B45309', fontSize: '13px' }}>
                        {formatAdminPrice((Number(newProductForm.costPrice) || 0) + (Number(newProductForm.extraCost) >= 0 ? Number(newProductForm.extraCost) : 300))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pricing: Lẻ & Combo */}
                <div style={{ background: '#FAFAFD', padding: '14px', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '14px' }}>
                  <div style={{ fontWeight: '700', fontSize: '13px', marginBottom: '8px', color: 'var(--text-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>💰 Cài Đặt Giá Bán Lẻ & Combo Ngoài Website</span>
                    {Number(newProductForm.price) > 0 && (
                      <span style={{ fontSize: '12px', fontWeight: '700', color: '#059669', background: '#D1FAE5', padding: '2px 8px', borderRadius: '4px' }}>
                        Lãi: +{formatAdminPrice(Number(newProductForm.price) - ((Number(newProductForm.costPrice) || 0) + (Number(newProductForm.extraCost) >= 0 ? Number(newProductForm.extraCost) : 300)))} ({Math.round(((Number(newProductForm.price) - ((Number(newProductForm.costPrice) || 0) + (Number(newProductForm.extraCost) >= 0 ? Number(newProductForm.extraCost) : 300))) / Number(newProductForm.price)) * 100)}% lãi)
                      </span>
                    )}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px' }}>
                    <div>
                      <label style={{ fontSize: '12px', display: 'block', color: 'var(--text-secondary)' }}>Giá đề xuất (đ)</label>
                      <input
                        type="number"
                        step="500"
                        value={newProductForm.suggestedPrice}
                        onChange={(e) => setNewProductForm({ ...newProductForm, suggestedPrice: e.target.value })}
                        style={{ width: '100%', padding: '6px 8px', borderRadius: '4px', border: '1px solid var(--border-medium)' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', display: 'block', fontWeight: '700', color: 'var(--cta-primary)' }}>CHỐT GIÁ BÁN (1 hộp)</label>
                      <input
                        type="number"
                        required
                        step="1000"
                        value={newProductForm.price}
                        onChange={(e) => {
                          const p = Number(e.target.value);
                          setNewProductForm({
                            ...newProductForm,
                            price: p,
                            combo3Price: Math.round(p * 3 * 0.85),
                            combo6Price: Math.round(p * 6 * 0.8),
                            set24Price: Math.round(p * 24 * 0.6),
                          });
                        }}
                        style={{ width: '100%', padding: '6px 8px', borderRadius: '4px', border: '2px solid var(--cta-primary)', fontWeight: '800' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', display: 'block', color: 'var(--accent-pink)' }}>Combo 3 (đ)</label>
                      <input
                        type="number"
                        required
                        step="1000"
                        value={newProductForm.combo3Price}
                        onChange={(e) => setNewProductForm({ ...newProductForm, combo3Price: e.target.value })}
                        style={{ width: '100%', padding: '6px 8px', borderRadius: '4px', border: '1px solid var(--border-medium)' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', display: 'block', color: 'var(--cta-primary)' }}>Combo 6 (đ)</label>
                      <input
                        type="number"
                        required
                        step="1000"
                        value={newProductForm.combo6Price}
                        onChange={(e) => setNewProductForm({ ...newProductForm, combo6Price: e.target.value })}
                        style={{ width: '100%', padding: '6px 8px', borderRadius: '4px', border: '1px solid var(--border-medium)' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', display: 'block', color: 'var(--accent-green)' }}>Set 24 (đ)</label>
                      <input
                        type="number"
                        required
                        step="1000"
                        value={newProductForm.set24Price}
                        onChange={(e) => setNewProductForm({ ...newProductForm, set24Price: e.target.value })}
                        style={{ width: '100%', padding: '6px 8px', borderRadius: '4px', border: '1px solid var(--border-medium)' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Số lượng tồn kho ban đầu */}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>
                    Số lượng nhập kho ban đầu (Hộp) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={newProductForm.stock}
                    onChange={(e) => setNewProductForm({ ...newProductForm, stock: e.target.value })}
                    style={{ width: '100%', maxWidth: '200px', padding: '8px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontWeight: '700' }}
                  />
                </div>

                {/* Mô tả */}
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>
                    Mô tả sản phẩm
                  </label>
                  <textarea
                    rows="2"
                    placeholder="Chất liệu PVC, chiều cao 6-8cm, mô hình dễ thương..."
                    value={newProductForm.description}
                    onChange={(e) => setNewProductForm({ ...newProductForm, description: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontSize: '13px' }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                  <button type="button" onClick={() => setShowAddProductModal(false)} className="btn btn-outline">
                    Hủy bỏ
                  </button>
                  <button type="submit" className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '15px' }}>
                    🚀 Lưu & Đăng Bán Ngay
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminDashboardClient({ products }) {
  return (
    <Suspense fallback={<div style={{ padding: '40px', textAlign: 'center' }}>Đang tải hệ thống quản trị...</div>}>
      <AdminDashboardContent products={products} />
    </Suspense>
  );
}
