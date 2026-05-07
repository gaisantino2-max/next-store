"use client";

import React from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Trash2, Minus, Plus, CreditCard, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const { currentUser } = useAuth();
  const router = useRouter();

  const handleCheckout = () => {
    if (!currentUser) {
      router.push('/login?redirect=cart');
    } else {
      router.push('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-12 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShoppingCart className="text-gray-400" size={48} />
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">Your cart is empty!</h2>
        <p className="text-gray-500 mb-6">Browse our categories and discover our best deals!</p>
        <Link href="/" className="bg-brand-accent hover:bg-orange-600 text-white px-6 py-3 rounded font-bold shadow-md transition-all inline-block">
          START SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Cart Items List */}
      <div className="lg:w-3/4">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h1 className="text-lg font-bold text-gray-800">Cart ({cartItems.length})</h1>
          </div>
          
          <div className="divide-y divide-gray-100">
            {cartItems.map(item => (
              <div key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4">
                <div className="w-full sm:w-24 h-24 flex-shrink-0 bg-gray-50 rounded overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start gap-4">
                    <Link href={`/product/${item.id}`} className="font-medium text-gray-800 hover:text-brand-primary line-clamp-2">
                      {item.name}
                    </Link>
                    <div className="text-right">
                      <div className="font-bold text-lg text-gray-900">Ksh {(item.price * item.quantity).toLocaleString()}</div>
                      <div className="text-xs text-gray-500 mt-1">Ksh {item.price.toLocaleString()} each</div>
                    </div>
                  </div>
                  
                  <div className="mt-auto pt-4 flex justify-between items-center">
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 transition-colors font-medium"
                    >
                      <Trash2 size={16} />
                      <span className="hidden sm:inline">REMOVE</span>
                    </button>
                    
                    <div className="flex items-center border border-gray-300 rounded">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 hover:bg-gray-100 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="px-4 py-1 font-medium min-w-[3rem] text-center text-gray-800">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-gray-100 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Summary */}
      <div className="lg:w-1/4">
        <div className="bg-white rounded-lg shadow-sm p-4 sticky top-20">
          <h2 className="text-sm font-bold text-gray-800 uppercase mb-4 pb-3 border-b border-gray-100">Cart Summary</h2>
          
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600">Subtotal</span>
            <span className="text-xl font-bold text-gray-900">Ksh {getCartTotal().toLocaleString()}</span>
          </div>
          
          <div className="text-xs text-gray-500 mb-6 text-center">
            Delivery fees not included yet.
          </div>
          
          <button 
            onClick={handleCheckout}
            className="w-full bg-brand-accent hover:bg-green-700 text-white py-3 rounded font-bold transition-all flex items-center justify-center gap-2"
          >
            <CreditCard size={18} />
            CHECKOUT (Ksh {getCartTotal().toLocaleString()})
          </button>
        </div>
      </div>
    </div>
  );
}
