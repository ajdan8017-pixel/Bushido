import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FilterModule } from './components/FilterModule';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CraftSection } from './components/CraftSection';
import { PRODUCTS } from './data/products';
import { FilterState, Product, CartItem } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'catalog' | 'craft'>('catalog');
  
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    category: 'all',
    bladeLengthRange: [0, 150],
    steelGrades: [],
    grindTypes: [],
    minHrc: 55,
    sortBy: 'popular',
  });

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter((product) => {
      // Search query
      if (
        filters.searchQuery &&
        !product.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) &&
        !product.steelGrade.toLowerCase().includes(filters.searchQuery.toLowerCase()) &&
        !product.description.toLowerCase().includes(filters.searchQuery.toLowerCase())
      ) {
        return false;
      }

      // Category
      if (filters.category !== 'all' && product.category !== filters.category) {
        return false;
      }

      // Blade length range
      if (
        product.bladeLengthCm < filters.bladeLengthRange[0] ||
        product.bladeLengthCm > filters.bladeLengthRange[1]
      ) {
        return false;
      }

      // Steel grades
      if (
        filters.steelGrades.length > 0 &&
        !filters.steelGrades.includes(product.steelGrade)
      ) {
        return false;
      }

      // Grind types
      if (
        filters.grindTypes.length > 0 &&
        !filters.grindTypes.includes(product.grindType)
      ) {
        return false;
      }

      return true;
    });

    // Sorting
    result.sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'length-desc') return b.bladeLengthCm - a.bladeLengthCm;
      if (filters.sortBy === 'hrc-desc') return b.hardnessHrc - a.hardnessHrc;
      return 0; // default popular
    });

    return result;
  }, [filters]);

  const handleResetFilters = () => {
    setFilters({
      searchQuery: '',
      category: 'all',
      bladeLengthRange: [0, 150],
      steelGrades: [],
      grindTypes: [],
      minHrc: 55,
      sortBy: 'popular',
    });
  };

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-zinc-800 selection:text-zinc-100">
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        openCart={() => setIsCartOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'catalog' && (
          <>
            <Hero
              onExploreCatalog={() => {
                const el = document.getElementById('catalog-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            <div id="catalog-section" className="max-w-7xl mx-auto px-6 py-12 space-y-12">
              {/* Advanced Filtering Module */}
              <FilterModule
                filters={filters}
                setFilters={setFilters}
                totalResults={filteredProducts.length}
                onReset={handleResetFilters}
              />

              {/* Product Grid */}
              {filteredProducts.length === 0 ? (
                <div className="text-center py-20 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                  <h3 className="text-lg font-semibold text-zinc-300 mb-2">
                    По вашему запросу ничего не найдено
                  </h3>
                  <p className="text-xs text-zinc-500 mb-4">
                    Попробуйте изменить параметры фильтрации по длине клинка, стали или заточке.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="px-4 py-2 bg-zinc-100 text-zinc-950 text-xs font-semibold rounded-lg"
                  >
                    Сбросить фильтры
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpenModal={(p) => setModalProduct(p)}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              )}
            </div>

            <CraftSection />
          </>
        )}

        {activeTab === 'craft' && (
          <div className="max-w-7xl mx-auto px-6 py-12">
            <CraftSection />
          </div>
        )}
      </main>

      {/* Product Detail Specifications Modal */}
      <ProductModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-800 py-8 px-6 text-center text-xs text-zinc-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-mono tracking-wider text-zinc-300">
            © BUSHIDO 武士道. All rights reserved.
          </div>
          <div className="flex gap-6">
            <span className="hover:text-zinc-200 cursor-pointer">Гарантия и доставка</span>
            <span className="hover:text-zinc-200 cursor-pointer">Уход за клинками</span>
            <span className="hover:text-zinc-200 cursor-pointer">Контакты кузнецов</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
