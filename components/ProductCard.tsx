import React, { useState } from 'react';
import { Plus, Minus, AlertCircle } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { t, language, addToCart } = useApp();
  const [qty, setQty] = useState(product.minOrder || 1);
  const [selectedOption, setSelectedOption] = useState(product.options ? product.options[0] : undefined);

  // Determine step size. If minOrder is fractional (e.g. 0.5), use 0.5 step.
  const step = product.minOrder && product.minOrder < 1 ? 0.5 : 1;

  const handleIncrement = () => {
    if (product.maxOrder && qty >= product.maxOrder) return;
    setQty(q => q + step);
  };

  const handleDecrement = () => {
    if (product.minOrder && qty <= product.minOrder) return;
    if (qty > step) setQty(q => q - step);
  };

  const handleAdd = () => {
    addToCart(product, qty, selectedOption);
    setQty(product.minOrder || 1); // Reset to min
  };

  const displayName = language === 'ta' ? (product.nameTa || product.name) : product.name;

  return (
    <div className={`bg-white rounded-xl shadow-sm border overflow-hidden flex flex-col transition-all duration-300 ${!product.available ? 'opacity-70 grayscale' : 'hover:shadow-md'}`}>
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img 
          src={product.thumbnail} 
          alt={displayName} 
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
        />
        {!product.available && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              {t('out_of_stock')}
            </span>
          </div>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-gray-800 line-clamp-2">{displayName}</h3>
          <span className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded-md text-xs font-semibold whitespace-nowrap">
            ₹{product.price}/{product.unit}
          </span>
        </div>

        {/* Option Selection (If options exist) */}
        {product.options && (
          <div className="mb-3">
            <select 
              value={selectedOption}
              onChange={(e) => setSelectedOption(e.target.value)}
              className="w-full text-sm border-gray-200 rounded-md focus:ring-emerald-500 focus:border-emerald-500 bg-gray-50 py-1"
            >
              {product.options.map(opt => (
                <option key={opt} value={opt}>
                  {opt.replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="mt-auto pt-3 flex items-center justify-between gap-3">
          {/* Quantity Controls */}
          <div className="flex items-center border border-gray-300 rounded-lg bg-gray-50">
            <button 
              onClick={handleDecrement}
              disabled={!product.available}
              className="p-2 text-gray-600 hover:text-emerald-600 disabled:opacity-50"
            >
              <Minus size={16} />
            </button>
            <span className="w-10 text-center font-medium text-gray-900 text-sm">{qty}</span>
            <button 
              onClick={handleIncrement}
              disabled={!product.available}
              className="p-2 text-gray-600 hover:text-emerald-600 disabled:opacity-50"
            >
              <Plus size={16} />
            </button>
          </div>

          {/* Add Button */}
          <button 
            onClick={handleAdd}
            disabled={!product.available}
            className="flex-1 bg-emerald-600 text-white py-2 px-3 rounded-lg font-medium text-sm hover:bg-emerald-700 active:bg-emerald-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            {t('add')}
          </button>
        </div>
        
        {/* Min/Max Order Info */}
        {(product.minOrder && product.minOrder > 0) || product.maxOrder ? (
            <div className="text-[10px] text-gray-400 mt-2 flex items-center gap-1">
                <AlertCircle size={10} />
                {product.minOrder ? `${t('min_order')}: ${product.minOrder}${product.unit}` : ''}
                {product.minOrder && product.maxOrder ? ' • ' : ''}
                {product.maxOrder ? `${t('max_order')}: ${product.maxOrder}${product.unit}` : ''}
            </div>
        ) : null}
      </div>
    </div>
  );
};

export default ProductCard;