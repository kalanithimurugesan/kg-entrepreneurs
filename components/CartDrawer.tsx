import React from 'react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, onCheckout }) => {
  const { cart, removeFromCart, updateCartQuantity, t, language } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal >= 500 ? 0 : 30;
  const total = subtotal + deliveryFee;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col transform transition-transform duration-300 animate-in slide-in-from-right">
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <ShoppingBag className="text-emerald-600" />
            {t('cart')} <span className="text-sm font-normal text-gray-500">({cart.length})</span>
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
              <ShoppingBag size={64} className="opacity-20" />
              <p className="text-lg">{t('empty_cart')}</p>
              <button onClick={onClose} className="text-emerald-600 font-medium hover:underline">
                {t('back_to_shop')}
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const step = item.minOrder && item.minOrder < 1 ? 0.5 : 1;
              return (
                <div key={`${item.id}-${item.selectedOption}`} className="flex gap-4 p-3 border rounded-lg hover:border-emerald-200 transition-colors bg-white shadow-sm">
                  <img src={item.thumbnail} alt={item.name} className="w-20 h-20 object-cover rounded-md bg-gray-100" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                          <h3 className="font-semibold text-gray-800">
                            {language === 'ta' ? (item.nameTa || item.name) : item.name}
                          </h3>
                          {item.selectedOption && (
                              <p className="text-xs text-gray-500 capitalize">
                                  {item.selectedOption.replace('_', ' ')}
                              </p>
                          )}
                      </div>
                      <span className="font-medium text-emerald-700">₹{item.price * item.quantity}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">₹{item.price}/{item.unit}</p>
                    
                    <div className="flex justify-between items-center mt-3">
                      <div className="flex items-center border rounded-md">
                        <button 
                          onClick={() => updateCartQuantity(item.id, Math.max(0, item.quantity - step))}
                          className="px-2 py-1 text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-l-md"
                        >
                          -
                        </button>
                        <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.id, item.quantity + step)}
                          className="px-2 py-1 text-gray-600 hover:text-emerald-500 hover:bg-emerald-50 rounded-r-md"
                        >
                          +
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:bg-red-50 p-1.5 rounded-md transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-4 border-t bg-gray-50 space-y-3">
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>{t('subtotal')}</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>{t('delivery_fee')}</span>
                <span className={deliveryFee === 0 ? "text-emerald-600 font-medium" : ""}>
                    {deliveryFee === 0 ? t('free') : `₹${deliveryFee}`}
                </span>
              </div>
              {deliveryFee > 0 && (
                  <p className="text-xs text-emerald-600">{t('delivery_note')}</p>
              )}
            </div>
            
            <div className="flex justify-between text-lg font-bold text-gray-900 border-t pt-3 border-gray-200">
              <span>{t('total')}</span>
              <span>₹{total}</span>
            </div>

            <button 
              onClick={onCheckout}
              className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 transition-all shadow-md active:scale-[0.98]"
            >
              {t('checkout')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;