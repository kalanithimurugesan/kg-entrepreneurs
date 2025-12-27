import React from 'react';
import { ShoppingCart, UserCog, Leaf, History } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface HeaderProps {
  onOpenCart: () => void;
  onOpenOrders: () => void;
  onToggleAdmin: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenCart, onOpenOrders, onToggleAdmin }) => {
  const { language, setLanguage, cart, t, isAdmin } = useApp();
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-emerald-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo Area */}
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => isAdmin && onToggleAdmin()}>
          <div className="bg-white p-1.5 rounded-full">
            <Leaf className="text-emerald-600 w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight">{t('app_name')}</h1>
            <p className="text-xs text-emerald-100 opacity-90 hidden sm:block">Fresh & Daily</p>
          </div>
        </div>

        {/* Actions Area */}
        <div className="flex items-center space-x-4">
          {/* Language Toggle */}
          <button 
            onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
            className="text-sm font-medium bg-emerald-700 hover:bg-emerald-800 px-3 py-1 rounded-full transition-colors border border-emerald-500"
          >
            {language === 'en' ? 'தமிழ்' : 'English'}
          </button>

          {/* Orders Button */}
          <button
            onClick={onOpenOrders}
            className="p-2 hover:bg-emerald-700 rounded-full transition-colors"
            title="My Orders"
          >
            <History className="w-6 h-6" />
          </button>

          {/* Admin Toggle (Hidden in prod ideally, but accessible here for demo) */}
          <button 
            onClick={onToggleAdmin}
            className={`p-2 rounded-full transition-colors ${isAdmin ? 'bg-yellow-500 text-emerald-900' : 'hover:bg-emerald-700'}`}
            title={t('admin_panel')}
          >
            <UserCog className="w-6 h-6" />
          </button>

          {/* Cart Trigger */}
          <button 
            onClick={onOpenCart}
            className="relative p-2 hover:bg-emerald-700 rounded-full transition-colors"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate-pulse border-2 border-emerald-600">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;