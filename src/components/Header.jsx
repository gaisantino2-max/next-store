"use client";
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, ShoppingCart, Menu, User, LogOut, X, Monitor, Smartphone, Printer, Camera, Power, LayoutGrid } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useSearch } from '../context/SearchContext';

const Header = () => {
  const { currentUser, logout } = useAuth();
  const { getCartCount } = useCart();
  const { searchQuery, setSearchQuery, suggestions, setSelectedProduct } = useSearch();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setSearchQuery('');
    setShowSuggestions(false);
    router.push(`/product/${product.id}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setMobileMenuOpen(false);
      router.push('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  const categories = useMemo(() => [
    { label: 'Laptops', icon: <Smartphone size={18} />, path: '/category/laptops' },
    { label: 'Desktops', icon: <Monitor size={18} />, path: '/category/desktops' },
    { label: 'All-In-One PC', icon: <Monitor size={18} />, path: '/category/all-in-one-pc' },
    { label: 'Printers', icon: <Printer size={18} />, path: '/category/printers' },
    { label: 'Projectors', icon: <Monitor size={18} />, path: '/category/projectors' },
    { label: 'Digital Camera', icon: <Camera size={18} />, path: '/category/digital-camera' },
    { label: 'UPS & Power', icon: <Power size={18} />, path: '/category/ups-&-power-backup' },
    { label: 'All Categories', icon: <LayoutGrid size={18} />, path: '/' },
  ], []);

  return (
    <>
      <header className="bg-brand-primary text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            {/* Mobile Menu Button & Logo */}
            <div className={`flex items-center gap-4 ${showMobileSearch ? 'hidden' : 'flex'}`}>
              <button
                className="sm:hidden text-white hover:text-brand-accent transition-colors"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu size={26} />
              </button>
              <Link href="/" className="shrink-0 flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-accent transition-transform group-hover:scale-110">
                  <img src="/icons.png" alt="Gaab Solutions Ltd" width="40" height="40" className="w-full h-full object-cover" />
                </div>
                <span className="font-black text-2xl tracking-tighter text-white">GAAB</span>
              </Link>
            </div>

            {/* Desktop Search Bar */}
            <div className="hidden sm:flex flex-1 max-w-2xl mx-8 relative" ref={searchRef}>
              <form onSubmit={handleSearchSubmit} className="flex w-full rounded-md overflow-hidden border-2 border-brand-accent">
                <input
                  type="text"
                  placeholder="Search products, brands and categories"
                  className="w-full pl-4 pr-4 py-2 text-gray-900 bg-white focus:outline-none text-sm"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                />
                <button type="submit" className="flex items-center px-5 bg-green-600 hover:bg-green-800 text-white transition-colors gap-2 font-medium text-sm whitespace-nowrap">
                  <Search size={18} />
                  Search
                </button>
              </form>

              {/* Autocomplete Suggestions Dropdown */}
              {showSuggestions && searchQuery.trim() && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-200 max-h-80 overflow-y-auto z-50">
                  {suggestions.length > 0 ? (
                    <ul>
                      {suggestions.map(product => (
                        <li key={product.id}>
                          <button
                            onClick={() => handleSelectProduct(product)}
                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-green-50 transition-colors text-left border-b border-gray-50 last:border-0"
                          >
                            <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-800 truncate">{product.name}</p>
                              <p className="text-xs text-gray-500">{product.brand} · {product.category}</p>
                            </div>
                            <span className="text-sm font-bold text-green-600 whitespace-nowrap">Ksh {product.price.toLocaleString()}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="px-4 py-6 text-center text-sm text-gray-500">
                      No products found for "<span className="font-medium text-gray-700">{searchQuery}</span>"
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Account, Mobile Search Icon & Cart */}
            <div className="flex items-center gap-4 sm:gap-6">
              {/* Mobile Search Toggle */}
              <button 
                onClick={() => setShowMobileSearch(!showMobileSearch)}
                className={`sm:hidden text-white hover:text-brand-accent transition-colors ${showMobileSearch ? 'hidden' : 'block'}`}
              >
                <Search size={24} />
              </button>

              {/* Full Mobile Search Bar (when expanded) */}
              {showMobileSearch && (
                <div className="flex-1 flex items-center gap-2 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="flex-1 flex rounded-md overflow-hidden border-2 border-brand-accent bg-white">
                    <input
                      type="text"
                      autoFocus
                      placeholder="Search..."
                      className="w-full pl-3 pr-2 py-1.5 text-gray-900 focus:outline-none text-sm"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button className="px-3 bg-green-600 text-white">
                      <Search size={18} />
                    </button>
                  </div>
                  <button 
                    onClick={() => setShowMobileSearch(false)}
                    className="text-white hover:text-brand-accent p-1"
                  >
                    <X size={24} />
                  </button>
                </div>
              )}

              <div className={`hidden md:flex items-center gap-4 ${showMobileSearch ? 'md:flex' : ''}`}>
                {currentUser ? (
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-sm">Hi, {currentUser.name || currentUser.displayName || 'User'}</span>
                    <button
                      onClick={handleLogout}
                      className="hover:text-brand-accent transition-colors flex items-center gap-1 text-sm text-gray-300"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                ) : (
                  <Link href="/login" className="flex items-center gap-1 hover:text-brand-accent transition-colors">
                    <User size={18} />
                    <span className="font-medium text-sm">Sign In</span>
                  </Link>
                )}
              </div>

              <Link href="/cart" className={`items-center gap-2 hover:text-brand-accent transition-colors group ${showMobileSearch ? 'hidden' : 'flex'}`}>
                <div className="relative">
                  <ShoppingCart size={24} />
                  {getCartCount() > 0 && (
                    <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center transform group-hover:scale-110 transition-transform">
                      {getCartCount()}
                    </span>
                  )}
                </div>
                <span className="hidden sm:block font-medium text-sm">Cart</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 sm:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out sm:hidden ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="bg-brand-primary px-4 py-4 flex items-center justify-between">
          <div>
            {currentUser ? (
              <div>
                <p className="text-white font-bold text-base">{currentUser.name || currentUser.displayName || 'User'}</p>
                <p className="text-green-300 text-xs">{currentUser.email}</p>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
                  <img src="/icons.png" alt="GAAB" width="40" height="40" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-white font-black text-xl tracking-tighter leading-none">GAAB</p>
                  <div className="flex gap-2 mt-0.5">
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[10px] text-green-300 font-bold hover:underline uppercase"
                    >
                      Sign In
                    </Link>
                    <span className="text-white/30 text-[10px]">|</span>
                    <Link
                      href="/signup"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[10px] text-green-300 font-bold hover:underline uppercase"
                    >
                      Join
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-white hover:text-brand-accent transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Drawer Categories */}
        <div className="py-2">
          <p className="text-xs font-bold text-gray-400 uppercase px-4 py-2 tracking-wider">Browse Categories</p>
          <nav>
            {categories.map((cat, i) => (
              <Link
                key={i}
                href={cat.path}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-brand-accent transition-colors border-b border-gray-50 text-sm font-medium"
              >
                <span className="text-brand-accent">{cat.icon}</span>
                {cat.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Drawer Footer */}
        {currentUser && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-2 px-4 border border-red-300 text-red-500 rounded-md hover:bg-red-50 transition-colors text-sm font-medium"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Header;
