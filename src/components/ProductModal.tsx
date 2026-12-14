import React from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl text-zinc-100 max-h-[90vh] flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Image */}
        <div className="w-full md:w-1/2 bg-zinc-900 relative flex flex-col items-center justify-center p-6 border-b md:border-b-0 md:border-r border-zinc-800">
          <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-zinc-950 shadow-inner">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Right: Detailed Specs */}
        <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-2">
              <span className="uppercase">{product.categoryLabel}</span>
              <span>·</span>
              <span>ID: {product.id}</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100 mb-2">
              {product.name}
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Technical Specifications Table */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono">
              Технические характеристики
            </h3>
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl divide-y divide-zinc-800/80 text-xs font-mono">
              <div className="flex justify-between p-3">
                <span className="text-zinc-400">Марка стали:</span>
                <span className="text-zinc-200 font-semibold">{product.steelGrade}</span>
              </div>
              <div className="flex justify-between p-3">
                <span className="text-zinc-400">Твердость (HRC):</span>
                <span className="text-zinc-200 font-semibold">{product.hardnessHrc} HRC</span>
              </div>
              <div className="flex justify-between p-3">
                <span className="text-zinc-400">Длина клинка:</span>
                <span className="text-zinc-200 font-semibold">{product.bladeLengthCm} см</span>
              </div>
              <div className="flex justify-between p-3">
                <span className="text-zinc-400">Общая длина:</span>
                <span className="text-zinc-200 font-semibold">{product.overallLengthCm} см</span>
              </div>
              <div className="flex justify-between p-3">
                <span className="text-zinc-400">Толщина обуха:</span>
                <span className="text-zinc-200 font-semibold">{product.bladeThicknessMm} мм</span>
              </div>
              <div className="flex justify-between p-3">
                <span className="text-zinc-400">Тип заточки:</span>
                <span className="text-zinc-200 font-semibold">{product.grindType}</span>
              </div>
              <div className="flex justify-between p-3">
                <span className="text-zinc-400">Материал рукояти:</span>
                <span className="text-zinc-200 font-semibold text-right max-w-[200px] truncate">
                  {product.handleMaterial}
                </span>
              </div>
              <div className="flex justify-between p-3">
                <span className="text-zinc-400">Ножны / Сая:</span>
                <span className="text-zinc-200 font-semibold text-right max-w-[200px] truncate">
                  {product.sheath}
                </span>
              </div>
              <div className="flex justify-between p-3">
                <span className="text-zinc-400">Вес:</span>
                <span className="text-zinc-200 font-semibold">{product.weightGrams} г</span>
              </div>
              <div className="flex justify-between p-3">
                <span className="text-zinc-400">Технология ковки:</span>
                <span className="text-zinc-200 font-semibold text-right max-w-[200px] truncate">
                  {product.forgingTechnique}
                </span>
              </div>
            </div>
          </div>

          {/* Price & Buy Action */}
          <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
            <div>
              <span className="text-xs text-zinc-400 block">Стоимость</span>
              <span className="text-2xl font-bold font-mono text-zinc-100">
                {product.price.toLocaleString()} {product.currency}
              </span>
            </div>

            <button
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="flex items-center gap-2 px-6 py-3 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-semibold rounded-xl transition-colors shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Добавить в корзину</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
