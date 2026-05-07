"use client";

import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { Phone, CreditCard, ChevronRight, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import axios from 'axios';

export default function Checkout() {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { currentUser } = useAuth();
  const router = useRouter();

  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: Info, 2: Payment, 3: Success
  const [error, setError] = useState('');
  const [orderId, setOrderId] = useState(null);

  const total = getCartTotal();

  // Protect route
  useEffect(() => {
    if (!currentUser) {
      router.push('/login?redirect=checkout');
    }
  }, [currentUser, router]);

  const handleCreateOrder = async () => {
    try {
      setLoading(true);
      setError('');
      
      const response = await axios.post('/api/orders', {
        userId: currentUser.uid,
        items: cartItems,
        total: total
      });
      
      setOrderId(response.data.id);
      setStep(2);
    } catch (err) {
      setError('Failed to create order. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMpesaPayment = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      
      const response = await axios.post('/api/mpesa/pay', {
        phone,
        amount: total,
        orderId: orderId
      });
      
      if (response.data.ResponseCode === "0") {
        setStep(3);
        clearCart();
      } else {
        setError(response.data.CustomerMessage || 'Payment failed to initiate.');
      }
    } catch (err) {
      setError('M-Pesa service unavailable. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser) return null;

  if (step === 3) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600">
            <CheckCircle2 size={48} />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Successful!</h1>
        <p className="text-gray-600 mb-8 text-lg">
          Thank you for your purchase. We've sent a confirmation email to <strong>{currentUser.email}</strong>.
          Your order ID is <span className="font-mono bg-gray-100 px-2 py-1 rounded text-sm">{orderId}</span>.
        </p>
        <button 
          onClick={() => router.push('/')}
          className="bg-brand-primary hover:bg-green-700 text-white px-8 py-3 rounded-md font-bold transition-all shadow-lg"
        >
          CONTINUE SHOPPING
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-8 px-2 sm:px-4">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap pb-2">
        <span className={step >= 1 ? 'text-brand-primary font-bold' : ''}>1. Shipping Info</span>
        <ChevronRight size={14} />
        <span className={step >= 2 ? 'text-brand-primary font-bold' : ''}>2. Payment</span>
        <ChevronRight size={14} />
        <span className={step >= 3 ? 'text-brand-primary font-bold' : ''}>3. Confirmation</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side - Forms */}
        <div className="lg:w-2/3">
          {step === 1 && (
            <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <CheckCircle2 className="text-brand-primary" size={24} />
                Confirm Your Details
              </h2>
              
              <div className="grid grid-cols-1 gap-6">
                <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                  <p className="text-xs text-gray-500 uppercase font-bold mb-1">Customer Name</p>
                  <p className="font-medium text-gray-800">{currentUser.name || currentUser.displayName || 'Valued Customer'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                  <p className="text-xs text-gray-500 uppercase font-bold mb-1">Email Address</p>
                  <p className="font-medium text-gray-800">{currentUser.email}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-md border border-blue-100 flex items-start gap-3">
                  <AlertCircle className="text-blue-500 flex-shrink-0 mt-0.5" size={18} />
                  <p className="text-sm text-blue-700 leading-relaxed">
                    We'll use your registered email for order tracking and receipts. Make sure it's correct!
                  </p>
                </div>
              </div>

              <button 
                onClick={handleCreateOrder}
                disabled={loading || cartItems.length === 0}
                className="w-full bg-brand-primary hover:bg-green-700 text-white font-bold py-3 rounded-md transition-all mt-8 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : 'CONTINUE TO PAYMENT'}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 border border-gray-100 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <CreditCard className="text-white" size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">M-PESA Payment</h2>
                  <p className="text-sm text-gray-500">Pay securely via Lipa na M-PESA</p>
                </div>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm flex items-center gap-3">
                  <AlertCircle size={20} />
                  {error}
                </div>
              )}

              <form onSubmit={handleMpesaPayment} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                    M-PESA Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0712345678"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-lg font-medium tracking-wider"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <p className="mt-2 text-xs text-gray-500">
                    A payment request (STK Push) will be sent to this number.
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-md border border-green-100">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-green-800">Payment to:</span>
                    <span className="text-sm font-bold text-green-900 uppercase">Gaab Solutions Ltd</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-green-800">Total Amount:</span>
                    <span className="text-lg font-black text-green-900">Ksh {total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 px-4 border border-gray-300 text-gray-600 rounded-md font-bold hover:bg-gray-50 transition-colors"
                  >
                    BACK
                  </button>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="flex-[2] bg-brand-accent hover:bg-green-700 text-white font-bold py-3 px-4 rounded-md transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : `PAY Ksh ${total.toLocaleString()}`}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Right Side - Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 sticky top-20">
            <div className="p-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900 uppercase text-sm tracking-widest">Order Summary</h2>
            </div>
            <div className="p-4 max-h-[40vh] overflow-y-auto">
              {cartItems.map(item => (
                <div key={item.id} className="flex gap-3 mb-4 last:mb-0">
                  <div className="w-12 h-12 bg-gray-50 rounded overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-800 line-clamp-1">{item.name}</p>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-[10px] text-gray-500">Qty: {item.quantity}</span>
                      <span className="font-medium text-gray-900 text-xs">Ksh {(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-100 rounded-b-lg">
              <div className="flex justify-between items-center font-bold text-gray-900">
                <span>Total Due</span>
                <span className="text-xl">Ksh {total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
