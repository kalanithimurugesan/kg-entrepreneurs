import React, { useState } from 'react';
import { ArrowLeft, Save, TrendingUp, Package, IndianRupee, Activity, Upload, ShoppingBag, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../constants';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface AdminPanelProps {
  onBack: () => void;
}

type Tab = 'dashboard' | 'products' | 'orders';

const AdminPanel: React.FC<AdminPanelProps> = ({ onBack }) => {
  const { products, updateProduct, t, orders, updateOrderStatus } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  // Mock Sales Data Generation
  const salesData = [
    { name: 'Mon', sales: 4000 },
    { name: 'Tue', sales: 3000 },
    { name: 'Wed', sales: 5000 },
    { name: 'Thu', sales: 2780 },
    { name: 'Fri', sales: 6890 },
    { name: 'Sat', sales: 8390 },
    { name: 'Sun', sales: 7490 },
  ];

  const totalSalesToday = orders.filter(o => o.paymentStatus === 'paid' || o.paymentMethod !== 'UPI').reduce((sum, order) => sum + order.total, 0) + 12450; 
  const pendingOrders = orders.filter(o => o.status === 'pending');

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      {/* Admin Header */}
      <div className="bg-gray-900 text-white shadow-md">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
                <Activity className="text-emerald-400" />
                {t('admin_panel')}
            </h1>
          </div>
          <button 
            onClick={onBack}
            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors border border-gray-700"
          >
            <ArrowLeft size={18} />
            {t('back_to_shop')}
          </button>
        </div>
        
        {/* Tab Navigation */}
        <div className="container mx-auto px-6 flex gap-6 mt-2">
            <button 
                onClick={() => setActiveTab('dashboard')}
                className={`pb-4 px-2 font-medium border-b-2 transition-colors ${activeTab === 'dashboard' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-gray-400 hover:text-gray-300'}`}
            >
                Dashboard
            </button>
            <button 
                onClick={() => setActiveTab('orders')}
                className={`pb-4 px-2 font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'orders' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-gray-400 hover:text-gray-300'}`}
            >
                Orders
                {pendingOrders.length > 0 && (
                    <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{pendingOrders.length}</span>
                )}
            </button>
            <button 
                onClick={() => setActiveTab('products')}
                className={`pb-4 px-2 font-medium border-b-2 transition-colors ${activeTab === 'products' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-gray-400 hover:text-gray-300'}`}
            >
                Products
            </button>
        </div>
      </div>

      <div className="container mx-auto p-4 sm:p-6 space-y-6">
        
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                            <TrendingUp className="text-emerald-600" />
                            {t('sales_report')}
                        </h2>
                        <p className="text-sm text-gray-500">Weekly Performance</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-gray-500">{t('daily_sales')}</p>
                        <p className="text-2xl font-bold text-emerald-600">₹{totalSalesToday.toLocaleString()}</p>
                    </div>
                </div>
                
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={salesData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                            <Tooltip 
                                cursor={{fill: '#f3f4f6'}}
                                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                            />
                            <Bar dataKey="sales" fill="#059669" radius={[4, 4, 0, 0]} barSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-800">Recent Orders</h2>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white p-12 rounded-xl border border-gray-200 text-center text-gray-400">
                        <ShoppingBag size={48} className="mx-auto mb-4 opacity-20" />
                        <p>No orders received yet.</p>
                    </div>
                ) : (
                    orders.map(order => (
                        <div key={order.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-gray-100 pb-4 mb-4">
                                <div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-lg font-bold text-gray-800">#{order.id}</span>
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                                            order.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                                            order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-gray-100 text-gray-600'
                                        }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {new Date(order.date).toLocaleString()} • {order.items.length} items
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xl font-bold text-emerald-600">₹{order.total}</p>
                                    <p className="text-sm text-gray-500">{order.paymentMethod}</p>
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div className="space-y-1">
                                    <p className="text-sm text-gray-600"><span className="font-medium">Payment Status:</span> 
                                        <span className={`ml-2 px-2 py-0.5 rounded text-xs font-bold uppercase ${
                                            order.paymentStatus === 'paid' ? 'text-green-600 bg-green-50' : 
                                            order.paymentStatus === 'failed' ? 'text-red-600 bg-red-50' :
                                            'text-orange-600 bg-orange-50'
                                        }`}>
                                            {order.paymentStatus}
                                        </span>
                                    </p>
                                    {order.paymentMethod === 'UPI' && order.paymentStatus === 'pending' && (
                                        <p className="text-xs text-orange-600 flex items-center gap-1">
                                            <Clock size={12} /> Verification Required
                                        </p>
                                    )}
                                </div>

                                {order.status === 'pending' && (
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => updateOrderStatus(order.id, 'confirmed', 'paid')}
                                            className="flex items-center gap-1 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium"
                                        >
                                            <CheckCircle size={16} />
                                            Confirm & Verify Payment
                                        </button>
                                        <button 
                                            onClick={() => updateOrderStatus(order.id, 'cancelled', 'failed')}
                                            className="flex items-center gap-1 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                                        >
                                            <XCircle size={16} />
                                            Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        )}

        {/* Product Management Tab */}
        {activeTab === 'products' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
            <div className="p-6 border-b bg-gray-50 flex justify-between items-center">
                <div>
                    <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                        <Package className="text-emerald-600" />
                        Product Management
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Update daily prices and stock available</p>
                </div>
                <button className="flex items-center gap-2 text-sm bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors">
                    <Upload size={16} />
                    Upload New Image
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-gray-50 text-gray-500 text-sm border-b">
                    <th className="p-4 font-medium">Product</th>
                    <th className="p-4 font-medium">Category</th>
                    <th className="p-4 font-medium">Price (₹)</th>
                    <th className="p-4 font-medium">Status</th>
                    <th className="p-4 font-medium text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {products.map(product => {
                        const categoryName = CATEGORIES.find(c => c.id === product.categoryId)?.name || product.categoryId;
                        return (
                            <tr key={product.id} className="hover:bg-gray-50 group">
                            <td className="p-4">
                                <div className="flex items-center gap-3">
                                    <img src={product.thumbnail} className="w-10 h-10 rounded-md object-cover bg-gray-200" alt="" />
                                    <div>
                                        <div className="font-medium text-gray-900">{product.name}</div>
                                        <div className="text-xs text-gray-400">{product.unit}</div>
                                    </div>
                                </div>
                            </td>
                            <td className="p-4 text-sm text-gray-600">
                                <span className="px-2 py-1 bg-gray-100 rounded text-xs">
                                    {categoryName}
                                </span>
                            </td>
                            <td className="p-4">
                                <div className="relative w-24">
                                    <IndianRupee size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                    type="number"
                                    value={product.price}
                                    onChange={(e) => updateProduct(product.id, { price: parseInt(e.target.value) || 0 })}
                                    className="w-full pl-6 pr-2 py-1.5 border border-gray-300 rounded focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm transition-all"
                                    />
                                </div>
                            </td>
                            <td className="p-4">
                                <button
                                onClick={() => updateProduct(product.id, { available: !product.available })}
                                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                                    product.available 
                                    ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' 
                                    : 'bg-red-100 text-red-700 hover:bg-red-200'
                                }`}
                                >
                                {product.available ? 'In Stock' : 'Out of Stock'}
                                </button>
                            </td>
                            <td className="p-4 text-right">
                                <button className="text-emerald-600 hover:text-emerald-800 p-2 hover:bg-emerald-50 rounded-full transition-colors" title="Save">
                                    <Save size={18} />
                                </button>
                            </td>
                            </tr>
                        )
                    })}
                </tbody>
                </table>
            </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;