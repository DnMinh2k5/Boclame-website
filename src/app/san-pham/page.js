'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import RecentlyViewedStrip from '@/components/RecentlyViewedStrip';
import { products, categories } from '@/data/products';
import { useInventory } from '@/context/InventoryContext';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured'); // featured, priceAsc, priceDesc, name
  const [filterStockOnly, setFilterStockOnly] = useState(false);
  const searchQuery = searchParams.get('search')?.trim().toLocaleLowerCase('vi') || '';
  const filter = searchParams.get('filter');
  const { stockByProduct } = useInventory();
  const availableProducts = useMemo(() => products.map((product) => ({
    ...product,
    ...(stockByProduct[product.id] || {}),
  })), [stockByProduct]);

  useEffect(() => {
    const category = searchParams.get('category');
    setSelectedCategory(categories.some((item) => item.id === category) ? category : 'all');
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let result = [...availableProducts];

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (searchQuery) {
      result = result.filter((p) => `${p.name} ${p.collection} ${p.category}`.toLocaleLowerCase('vi').includes(searchQuery));
    }
    if (filter === 'new') result = result.filter((p) => p.badges?.includes('new'));
    if (filter === 'sale') result = result.filter((p) => p.originalPrice > p.price);

    // Stock only
    if (filterStockOnly) {
      result = result.filter(p => p.stock > 0);
    }

    // Sorting
    if (sortBy === 'priceAsc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceDesc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    }

    return result;
  }, [availableProducts, selectedCategory, searchQuery, filter, sortBy, filterStockOnly]);

  return (
    <div className="container" style={{ padding: 'var(--space-2xl) var(--space-md)' }}>
      {/* Page Header */}
      <div style={{ marginBottom: 'var(--space-2xl)', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '36px', marginBottom: '8px', color: 'var(--text-primary)' }}>
          {searchQuery ? `Kết quả tìm kiếm: “${searchParams.get('search')}”` : filter === 'new' ? 'Hàng mới về' : filter === 'sale' ? 'Sản phẩm ưu đãi' : 'Túi Mù Blind Box Mini'}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '600px', margin: '0 auto' }}>
          Giá chỉ từ <strong style={{ color: 'var(--accent-pink)' }}>9k/hộp</strong>. Bán lẻ, combo 3 hộp, 6 hộp và nguyên set 24 hộp. <strong style={{ color: 'var(--accent-green)' }}>Freeship Hà Nội</strong> mọi đơn!
        </p>
      </div>

      <div className="shop-layout">
        {/* Sidebar Filters */}
        <aside className="shop-sidebar">
          {/* Category Filter */}
          <div className="filter-group">
            <h3 className="filter-title">Bộ Sưu Tập</h3>
            <div className="filter-options">
              <label className="filter-option">
                <input
                  type="radio"
                  name="catFilter"
                  checked={selectedCategory === 'all'}
                  onChange={() => setSelectedCategory('all')}
                />
                <span>Tất cả ({products.length})</span>
              </label>
              {categories.map(c => {
                const count = products.filter(p => p.category === c.id).length;
                return (
                  <label key={c.id} className="filter-option">
                    <input
                      type="radio"
                      name="catFilter"
                      checked={selectedCategory === c.id}
                      onChange={() => setSelectedCategory(c.id)}
                    />
                    <span>{c.name} ({count})</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Stock Filter */}
          <div className="filter-group">
            <h3 className="filter-title">Tình Trạng</h3>
            <div className="filter-options">
              <label className="filter-option">
                <input
                  type="checkbox"
                  checked={filterStockOnly}
                  onChange={(e) => setFilterStockOnly(e.target.checked)}
                />
                <span>Chỉ hiện sản phẩm còn hàng</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Mobile Quick Category Buttons */}
        <div className="shop-sidebar-mobile" style={{ marginBottom: 'var(--space-md)' }}>
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px' }}>
            <button
              onClick={() => setSelectedCategory('all')}
              className={`btn btn-sm ${selectedCategory === 'all' ? 'btn-primary' : 'btn-outline'}`}
            >
              Tất cả
            </button>
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`btn btn-sm ${selectedCategory === c.id ? 'btn-primary' : 'btn-outline'}`}
                style={{ whiteSpace: 'nowrap' }}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid & Toolbar */}
        <div className="shop-main">
          <div className="shop-toolbar">
            <div className="shop-count">
              Hiển thị <strong>{filteredProducts.length}</strong> sản phẩm
            </div>

            <div className="shop-sort" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <label htmlFor="sort-select" style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Sắp xếp:</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Nổi bật nhất</option>
                <option value="priceAsc">Giá: Thấp đến Cao</option>
                <option value="priceDesc">Giá: Cao đến Thấp</option>
                <option value="name">Tên A-Z</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 'var(--space-3xl) var(--space-md)', background: '#FFF', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px', color: 'var(--text-muted)' }}>
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Không tìm thấy túi mù phù hợp</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Vui lòng thử xóa bớt bộ lọc để tìm thêm sản phẩm.</p>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  router.push('/san-pham');
                  setSelectedCategory('all');
                  setFilterStockOnly(false);
                }}
              >
                Đặt lại bộ lọc
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      <RecentlyViewedStrip />
    </div>
  );
}

export default function ShopPage() {
  return <Suspense fallback={<div className="container" style={{ padding: 'var(--space-4xl)', textAlign: 'center' }}>Đang tải sản phẩm...</div>}><ShopContent /></Suspense>;
}
