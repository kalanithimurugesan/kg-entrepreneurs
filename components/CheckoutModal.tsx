import React, { useState } from 'react';
import { X, CheckCircle, CreditCard, Banknote, Smartphone, ScanLine, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 'details' | 'payment' | 'confirmation';

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { cart, t, clearCart, addOrder } = useApp();
  const [step, setStep] = useState<Step>('details');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'UPI'
  });
  const [showQr, setShowQr] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal >= 500 ? 0 : 30;
  const total = subtotal + deliveryFee;

  // UPI Configuration
  const upiId = "7010249422@ptsbi";
  const payeeName = "Kalanithi M";
  const upiUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${total}&cu=INR`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiUrl)}`;

  const handlePlaceOrder = () => {
    // If UPI is selected, we wait for user to confirm payment via QR
    // Then we set status to 'pending' (verification needed) or 'paid' (if auto-verified, but here manual)
    const isUpi = formData.paymentMethod === 'UPI';
    const paymentStatus = isUpi ? 'pending' : 'pending'; // In real app, COD is pending, UPI pending until webhook

    setTimeout(() => {
        const newOrder: Order = {
            id: Math.random().toString(36).substr(2, 9).toUpperCase(),
            items: [...cart],
            subtotal,
            deliveryFee,
            total,
            date: new Date().toISOString(),
            status: 'pending',
            paymentMethod: formData.paymentMethod,
            paymentStatus: 'pending' // Default to pending, admin verifies
        };
        addOrder(newOrder);
        clearCart();
        setStep('confirmation');
    }, 1000);
  };

  const handleUpiSelection = () => {
    setShowQr(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-lg font-bold text-gray-800">
            {step === 'confirmation' ? t('order_success') : t('checkout')}
          </h2>
          {step !== 'confirmation' && (
            <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full">
              <X size={20} className="text-gray-500" />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {step === 'details' && (
            <div className="space-y-4">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                  placeholder="Enter your full name"
                />
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                  placeholder="10 digit mobile number"
                />
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">Delivery Address</label>
                <textarea 
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-emerald-500 outline-none h-24 resize-none"
                  placeholder="House No, Street, Area, City"
                />
              </div>
            </div>
          )}

          {step === 'payment' && !showQr && (
            <div className="space-y-4">
              <div className="bg-emerald-50 p-4 rounded-lg mb-4">
                <div className="flex justify-between mb-2 text-sm text-gray-600">
                    <span>{t('total')} to Pay</span>
                    <span className="font-bold text-emerald-800 text-lg">₹{total}</span>
                </div>
              </div>

              <label className="block text-sm font-medium text-gray-700 mb-2">{t('payment_method')}</label>
              <div className="grid gap-3">
                {['UPI', 'Cash on Delivery', 'Debit Card'].map((method) => (
                  <label key={method} className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${formData.paymentMethod === method ? 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500' : 'hover:border-gray-300'}`}>
                    <input 
                      type="radio" 
                      name="payment" 
                      value={method} 
                      checked={formData.paymentMethod === method}
                      onChange={() => setFormData({...formData, paymentMethod: method})}
                      className="w-4 h-4 text-emerald-600 focus:ring-emerald-500"
                    />
                    <div className="ml-3 flex items-center gap-3">
                        {method === 'UPI' && <Smartphone className="text-purple-600" />}
                        {method === 'Cash on Delivery' && <Banknote className="text-green-600" />}
                        {method === 'Debit Card' && <CreditCard className="text-blue-600" />}
                        <span className="font-medium text-gray-900">{method}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 'payment' && showQr && (
             <div className="flex flex-col items-center justify-center space-y-6 py-4 animate-in fade-in">
                <div className="text-center">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Scan to Pay</h3>
                    <p className="text-gray-500 text-sm">Use Paytm, GPay, or PhonePe</p>
                </div>
                
                <div className="relative p-4 bg-white border-2 border-dashed border-emerald-300 rounded-xl shadow-sm">
                    <img src={qrCodeUrl} alt="UPI QR Code" className="w-48 h-48" />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
                         <ScanLine size={100} />
                    </div>
                </div>

                <div className="text-center space-y-1">
                    <p className="font-bold text-2xl text-emerald-700">₹{total}</p>
                    <p className="text-xs text-gray-500">Paying to: {payeeName}</p>
                    <p className="text-xs text-gray-400 font-mono select-all cursor-pointer hover:text-emerald-600" onClick={() => navigator.clipboard.writeText(upiId)}>{upiId}</p>
                </div>

                <div className="bg-yellow-50 text-yellow-800 text-xs p-3 rounded-lg w-full text-center">
                    After payment, click "Payment Done" below to place your order.
                </div>
             </div>
          )}

          {step === 'confirmation' && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{t('thank_you')}</h3>
              <p className="text-gray-500 mb-8">
                  Your order has been placed. 
                  {formData.paymentMethod === 'UPI' ? " Admin will verify your payment shortly." : " It will be delivered within 2-4 hours."}
              </p>
              
              <div className="bg-gray-50 p-4 rounded-lg inline-block text-left w-full max-w-xs">
                 <p className="text-sm text-gray-500 mb-1">Order Amount</p>
                 <p className="text-xl font-bold text-gray-900">₹{total}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {step !== 'confirmation' && (
          <div className="p-4 border-t bg-gray-50 flex gap-3">
            {step === 'payment' && !showQr && (
              <button 
                onClick={() => setStep('details')}
                className="flex-1 py-3 px-4 rounded-lg font-bold text-gray-700 hover:bg-gray-200 transition-colors"
              >
                Back
              </button>
            )}
            
            {step === 'payment' && showQr && (
                <button 
                onClick={() => setShowQr(false)}
                className="flex-1 py-3 px-4 rounded-lg font-bold text-gray-700 hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            )}

            <button 
              onClick={() => {
                if (step === 'details') {
                    if(formData.name && formData.phone && formData.address) setStep('payment');
                    else alert('Please fill in all details');
                }
                else if (step === 'payment') {
                    if (formData.paymentMethod === 'UPI' && !showQr) {
                        handleUpiSelection();
                    } else {
                        handlePlaceOrder();
                    }
                }
              }}
              className="flex-1 bg-emerald-600 text-white py-3 px-4 rounded-lg font-bold hover:bg-emerald-700 transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              {step === 'details' ? 'Proceed to Payment' : 
               (formData.paymentMethod === 'UPI' && !showQr) ? 'Show QR Code' : 
               (formData.paymentMethod === 'UPI' && showQr) ? 'Payment Done' :
               t('place_order')}
               {step === 'details' && <ArrowRight size={18} />}
            </button>
          </div>
        )}
        
        {step === 'confirmation' && (
            <div className="p-4 border-t bg-gray-50">
                <button 
                    onClick={onClose}
                    className="w-full bg-emerald-600 text-white py-3 px-4 rounded-lg font-bold hover:bg-emerald-700 transition-colors shadow-sm"
                >
                    Continue Shopping
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;