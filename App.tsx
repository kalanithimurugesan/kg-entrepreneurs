import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import OrdersDrawer from './components/OrdersDrawer';
import AdminPanel from './components/AdminPanel';
import CheckoutModal from './components/CheckoutModal';
import ScrollExpandMedia from './components/ui/scroll-expansion-hero';
import { PricingInteraction } from './components/ui/pricing-interaction';
import { CATEGORIES } from './constants';
import { Search, Sparkles } from 'lucide-react';

const KGApp = () => {
  const { products, language, t, isAdmin, setIsAdmin } = useApp();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  if (isAdmin) {
    return <AdminPanel onBack={() => setIsAdmin(false)} />;
  }

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.categoryId === selectedCategory;
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = product.name.toLowerCase().includes(searchLower) || 
                          (product.nameTa && product.nameTa.includes(searchQuery)); // Simple Tamil search match
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenOrders={() => setIsOrdersOpen(true)}
        onToggleAdmin={() => setIsAdmin(true)}
      />

      {/* Hero with Scroll Effect */}
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1280&auto=format&fit=crop"
        bgImageSrc="https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=1920&auto=format&fit=crop"
        title="Fresh Organic Essentials"
        date="Daily Supply"
        scrollToExpand="Scroll to Shop"
        textBlend
      >
        <div className="w-full bg-white rounded-t-3xl shadow-2xl -mt-10 pt-10 px-4 min-h-screen">
            {/* Search Section moved inside the content flow */}
            <div className="container mx-auto max-w-4xl mb-10">
                <div className="relative">
                    <input 
                        type="text" 
                        placeholder={t('search_placeholder')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full py-4 pl-12 pr-4 rounded-2xl shadow-lg border border-gray-100 focus:ring-4 focus:ring-emerald-400/30 outline-none text-gray-800 placeholder-gray-400 text-lg"
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
                </div>
            </div>

            {/* Main Content Area */}
            <main className="container mx-auto pb-10">
                
                {/* Category Pills */}
                <div className="flex gap-3 overflow-x-auto pb-6 no-scrollbar mb-6 justify-center">
                <button 
                    onClick={() => setSelectedCategory('all')}
                    className={`whitespace-nowrap px-6 py-2.5 rounded-full font-medium transition-all shadow-sm ${selectedCategory === 'all' ? 'bg-emerald-600 text-white ring-2 ring-emerald-200 transform scale-105' : 'bg-gray-100 text-gray-600 hover:bg-emerald-50 border border-gray-200'}`}
                >
                    All Items
                </button>
                {CATEGORIES.map(cat => (
                    <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`whitespace-nowrap px-6 py-2.5 rounded-full font-medium transition-all shadow-sm ${selectedCategory === cat.id ? 'bg-emerald-600 text-white ring-2 ring-emerald-200 transform scale-105' : 'bg-gray-100 text-gray-600 hover:bg-emerald-50 border border-gray-200'}`}
                    >
                    {language === 'ta' ? cat.nameTa : cat.name}
                    </button>
                ))}
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-20">
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
                </div>
                
                {filteredProducts.length === 0 && (
                    <div className="text-center py-20 text-gray-400">
                        <p className="text-xl">No products found matching your criteria.</p>
                    </div>
                )}

                {/* Membership Section */}
                <div className="border-t border-gray-100 pt-16">
                    <div className="text-center mb-8">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold tracking-wider uppercase mb-3">
                            <Sparkles size={12} />
                            Join the Club
                        </span>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">KG Prime Membership</h2>
                        <p className="text-gray-500 max-w-xl mx-auto mb-8">
                            Select a plan that suits your needs. Save more with annual billing.
                        </p>
                    </div>
                    
                    <PricingInteraction 
                        starterMonth={199}
                        starterAnnual={166}
                        proMonth={999}
                        proAnnual={833}
                    />
                </div>
            </main>
        </div>
      </ScrollExpandMedia>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
        }}
      />

      <OrdersDrawer 
        isOpen={isOrdersOpen} 
        onClose={() => setIsOrdersOpen(false)} 
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
      />
    </div>
  );
};

const App = () => (
  <AppProvider>
    <KGApp />
  </AppProvider>
);

export default App;