"use client";

import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import { SearchProvider } from '../context/SearchContext';

export default function ClientProviders({ children }) {
  return (
    <AuthProvider>
      <CartProvider>
        <SearchProvider>
          {children}
        </SearchProvider>
      </CartProvider>
    </AuthProvider>
  );
}
