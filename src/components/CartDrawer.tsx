import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, CheckCircle2 } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const COUNTRIES = [
  { name: 'Россия', code: '+7' },
  { name: 'Казахстан', code: '+7' },
  { name: 'Беларусь', code: '+375' },
  { name: 'США', code: '+1' },
  { name: 'Германия', code: '+49' },
  { name: 'Китай', code: '+86' },
  { name: 'Япония', code: '+81' },
  { name: 'Турция', code: '+90' },
  { name: 'Великобритания', code: '+44' },
  { name: 'Франция', code: '+33' },
];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [isCheckoutStep, setIsCheckoutStep] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    comment: '',
  });

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      onClearCart();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-zinc-950 border-l border-zinc-800 h-full flex flex-col text-zinc-100 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-zinc-300" />
            <h2 className="text-lg font-bold tracking-tight">Ваша корзина</h2>
            <span className="text-xs bg-zinc-800 px-2 py-0.5 rounded text-zinc-300 font-mono">
              {items.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {isSubmitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center text-zinc-100">
                <CheckCircle2 className="w-8 h-8 text-zinc-100" />
              </div>
              <h3 className="text-xl font-bold tracking-tight">Заказ успешно оформлен!</h3>
              <p className="text-sm text-zinc-400 max-w-xs">
                Мастер кузницы Kurogane свяжется с вами по номеру {selectedCountry.code} {phoneNumber} для подтверждения деталей ковки и доставки.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setIsCheckoutStep(false);
                  onClose();
                }}
                className="px-6 py-3 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-semibold text-xs rounded-xl transition-colors"
              >
                Вернуться к каталогу
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 text-zinc-500">
              <ShoppingBag className="w-12 h-12 stroke-1 text-zinc-700" />
              <p className="text-sm">Корзина пуста</p>
              <span className="text-xs text-zinc-600">Выберите катану, нож или мачете в каталоге</span>
            </div>
          ) : !isCheckoutStep ? (
            <>
              <div className="space-y-4">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 p-4 bg-zinc-900/80 border border-zinc-800 rounded-xl"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg bg-zinc-950 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-zinc-200 truncate">
                        {product.name}
                      </h4>
                      <div className="text-xs font-mono text-zinc-400 mt-0.5">
                        {product.price.toLocaleString()} {product.currency}
                      </div>

                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center border border-zinc-700 rounded bg-zinc-950">
                          <button
                            onClick={() => onUpdateQuantity(product.id, -1)}
                            className="p-1 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-mono text-zinc-200">{quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(product.id, 1)}
                            className="p-1 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => onRemoveItem(product.id)}
                          className="text-zinc-500 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <form onSubmit={handleSubmitOrder} className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 font-mono mb-2">
                Данные для доставки
              </h3>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">ФИО получателя</label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600"
                  placeholder="Иван Иванович"
                />
              </div>

              {/* Phone number with country selector */}
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Номер телефона</label>
                <div className="flex gap-2">
                  <select
                    value={selectedCountry.code}
                    onChange={(e) => {
                      const found = COUNTRIES.find((c) => c.code === e.target.value);
                      if (found) setSelectedCountry(found);
                    }}
                    className="bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-2 text-xs font-mono text-zinc-200 focus:outline-none focus:border-zinc-600"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.name + c.code} value={c.code}>
                        {c.name} ({c.code})
                      </option>
                    ))}
                  </select>
                  <div className="relative flex-1 flex items-center bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2">
                    <span className="text-xs font-mono text-zinc-400 mr-2 select-none">
                      {selectedCountry.code}
                    </span>
                    <input
                      required
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full bg-transparent text-sm text-zinc-100 focus:outline-none placeholder-zinc-600 font-mono"
                      placeholder="999 000-00-00"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Адрес доставки</label>
                <textarea
                  required
                  rows={3}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-zinc-600 resize-none"
                  placeholder="Город, улица, дом, квартира"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsCheckoutStep(false)}
                  className="w-1/2 py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium text-xs rounded-xl transition-colors border border-zinc-800"
                >
                  Назад
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-semibold text-xs rounded-xl transition-colors shadow"
                >
                  Подтвердить заказ
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer / Subtotal */}
        {!isSubmitted && items.length > 0 && (
          <div className="p-6 border-t border-zinc-800 bg-zinc-900/50 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Итого к оплате:</span>
              <span className="text-xl font-bold font-mono text-zinc-100">
                {subtotal.toLocaleString()} ₽
              </span>
            </div>

            {!isCheckoutStep ? (
              <button
                onClick={() => setIsCheckoutStep(true)}
                className="w-full py-3.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-semibold text-xs rounded-xl transition-colors shadow-lg"
              >
                Оформить заказ
              </button>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};
