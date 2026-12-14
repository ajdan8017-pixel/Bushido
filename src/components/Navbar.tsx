import React from 'react';
import { ShoppingBag, Shield } from 'lucide-react';

interface NavbarProps {
  activeTab: 'catalog' | 'craft';
  setActiveTab: (tab: 'catalog' | 'craft') => void;
  cartCount: number;
  openCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  openCart,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/80 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <div 
          onClick={() => setActiveTab('catalog')}
          className="cursor-pointer flex items-center gap-3 whitespace-nowrap shrink-0 group"
        >
          <div className="w-8 h-8 rounded bg-gradient-to-br from-zinc-700 to-zinc-900 border border-zinc-700 flex items-center justify-center shadow-lg group-hover:border-zinc-500 transition-colors">
            <span className="text-zinc-200 font-bold tracking-widest text-sm">武</span>
          </div>
          <div>
            <span className="text-lg font-bold tracking-wider text-zinc-100 font-mono flex items-center gap-2">
              <span>BUSHIDO</span>
              <span className="text-zinc-400 font-sans text-sm font-normal">武士道</span>
            </span>
            <span className="block text-[10px] text-zinc-400 tracking-widest uppercase">
              Forge & Blades
            </span>
          </div>
        </div>

        {/* Zone 2: Navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'catalog' ? 'text-zinc-100 font-semibold border-b border-zinc-400 pb-0.5' : ''
            }`}
          >
            Каталог ножей и катан
          </button>
          <button
            onClick={() => setActiveTab('craft')}
            className={`hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              activeTab === 'craft' ? 'text-zinc-100 font-semibold border-b border-zinc-400 pb-0.5' : ''
            }`}
          >
            <Shield className="w-4 h-4 text-zinc-400" />
            О кузнице
          </button>
        </nav>

        {/* Zone 3: Cart action */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            onClick={openCart}
            className="relative flex items-center gap-2 px-4 py-2 text-xs font-medium text-zinc-200 bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-zinc-800 hover:border-zinc-700 transition-all whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 text-zinc-400" />
            <span>Корзина</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-zinc-200 text-zinc-950 font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav sub-bar */}
      <div className="flex md:hidden items-center justify-around gap-2 pt-3 mt-3 border-t border-zinc-900 text-xs text-zinc-400">
        <button
          onClick={() => setActiveTab('catalog')}
          className={activeTab === 'catalog' ? 'text-zinc-100 font-semibold' : ''}
        >
          Каталог
        </button>
        <button
          onClick={() => setActiveTab('craft')}
          className={activeTab === 'craft' ? 'text-zinc-100 font-semibold' : ''}
        >
          О кузнице
        </button>
      </div>
    </header>
  );
};
