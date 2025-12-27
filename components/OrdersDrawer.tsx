import React from 'react';
import { X, Clock, Package, CheckCircle, ChevronRight, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface OrdersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const OrdersDrawer: React.FC<OrdersDrawerProps> = ({ isOpen, onClose }) => {
  const { orders, t, language } = useApp();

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
            <Clock className="text-emerald-600" />
            My Orders
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        {/* Orders List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
          {orders.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
              <Package size={64} className="opacity-20" />
              <p className="text-lg">No past orders found</p>
              <button onClick={onClose} className="text-emerald-600 font-medium hover:underline">
                Start Shopping
              </button>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                {/* Order Header */}
                <div className="p-4 border-b border-gray-100 flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-gray-800">#{order.id.toUpperCase()}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        order.status === 'delivered' ? 'bg-green-100 text-green-700' : 
                        order.status === 'confirmed' ? 'bg-blue-100 text-blue-700' : 
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      {new Date(order.date).toLocaleDateString(undefined, { 
                        year: 'numeric', month: 'short', day: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-600">₹{order.total}</p>
                    <p className="text-xs text-gray-500">{order.items.length} items</p>
                  </div>
                </div>

                {/* Order Items Preview */}
                <div className="p-4 bg-gray-50/30">
                  <div className="space-y-2">
                    {order.items.slice(0, 2).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-sm">
                        <span className="w-5 h-5 flex items-center justify-center bg-gray-200 text-gray-600 rounded text-xs font-medium">
                          {item.quantity}x
                        </span>
                        <span className="text-gray-700 truncate flex-1">
                          {language === 'ta' ? (item.nameTa || item.name) : item.name}
                        </span>
                        <span className="text-gray-500 text-xs">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                    {order.items.length > 2 && (
                      <p className="text-xs text-gray-500 italic pl-8">
                        + {order.items.length - 2} more items...
                      </p>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="p-3 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                       Payment: {order.paymentMethod}
                    </span>
                    <button className="text-xs font-medium text-emerald-600 flex items-center gap-1 hover:text-emerald-700">
                        View Details <ChevronRight size={14} />
                    </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default OrdersDrawer;