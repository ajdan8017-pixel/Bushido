import React from 'react';
import { FileText, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onOpenModal: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenModal,
  onAddToCart,
}) => {
  return (
    <div className="group bg-zinc-900/80 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-all duration-300 flex flex-col shadow-lg">
      {/* Image Container */}
      <div className="relative aspect-[4/3] bg-zinc-950 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />

        {/* Category & HRC badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase bg-zinc-950/80 backdrop-blur border border-zinc-700 text-zinc-300 rounded">
            {product.categoryLabel}
          </span>
          <span className="px-2.5 py-1 text-[10px] font-mono tracking-wider bg-zinc-800/90 text-zinc-200 rounded">
            {product.hardnessHrc} HRC
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[11px] font-mono text-zinc-400 mb-1">
            {product.steelGrade}
          </div>
          <h3 className="text-base font-semibold text-zinc-100 group-hover:text-zinc-300 transition-colors mb-2">
            {product.name}
          </h3>
          <p className="text-xs text-zinc-400 line-clamp-2 mb-4">
            {product.description}
          </p>

          {/* Specs Mini Strip */}
          <div className="grid grid-cols-2 gap-2 py-3 border-t border-b border-zinc-800/80 text-xs text-zinc-400 mb-4 font-mono">
            <div>
              Длина клинка:{' '}
              <span className="text-zinc-200 font-semibold">{product.bladeLengthCm} см</span>
            </div>
            <div>
              Вес: <span className="text-zinc-200 font-semibold">{product.weightGrams} г</span>
            </div>
          </div>
        </div>

        {/* Price & Actions */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <span className="text-xs text-zinc-400 block">Цена</span>
            <span className="text-lg font-bold font-mono text-zinc-100">
              {product.price.toLocaleString()} {product.currency}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenModal(product)}
              title="Технические характеристики"
              className="p-2.5 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors"
            >
              <FileText className="w-4 h-4" />
            </button>
            <button
              onClick={() => onAddToCart(product)}
              className="flex items-center gap-2 px-4 py-2.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-semibold text-xs rounded-lg transition-colors shadow"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>В корзину</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
