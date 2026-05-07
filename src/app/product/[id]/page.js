"use client";

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { fetchProducts } from '../../../services/productService';
import { Star, Truck, ShieldCheck, ChevronRight, Minus, Plus, ShoppingCart } from 'lucide-react';
import { useCart } from '../../../context/CartContext';

export default function ProductPage({ params }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const products = await fetchProducts();
        const foundProduct = products.find(p => p.id.toString() === id.toString());
        setProduct(foundProduct);
      } catch (error) {
        console.error("Failed to load product", error);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
      </div>
    );
  }

  if (!product) {
    return <div className="text-center py-20">Product not found.</div>;
  }

  return (
    <div className="bg-transparent flex flex-col gap-4">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 flex items-center gap-2">
        <Link href="/" className="hover:text-brand-primary">Home</Link>
        <ChevronRight size={14} />
        <Link href={`/category/${product.category.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-brand-primary">{product.category}</Link>
        <ChevronRight size={14} />
        <span className="text-gray-800 line-clamp-1">{product.name}</span>
      </nav>

      {/* Top Section - Image and Details */}
      <div className="bg-white rounded-lg shadow-sm flex flex-col md:flex-row overflow-hidden">
        
        {/* Image Gallery */}
        <div className="w-full md:w-5/12 p-4 md:border-r border-gray-100 flex flex-col">
          <div className="relative pt-[100%] rounded-md overflow-hidden bg-gray-50 mb-4">
            <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
            {product.discount && (
              <div className="absolute top-2 right-2 bg-brand-accent text-white text-sm font-bold px-2 py-1 rounded">
                -{product.discount}%
              </div>
            )}
          </div>
          {/* Thumbnails */}
          <div className="flex gap-2 justify-center">
            {[1, 2, 3].map((item) => (
              <div key={item} className="w-16 h-16 rounded border-2 border-brand-primary overflow-hidden cursor-pointer">
                <img src={product.image} alt="thumbnail" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="w-full md:w-7/12 p-4 sm:p-6 flex flex-col">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
          <div className="text-sm text-gray-500 mb-3 flex gap-2 items-center">
            Brand: <span className="text-brand-secondary hover:underline cursor-pointer">{product.brand}</span>
          </div>

          <div className="flex items-center gap-1 mb-4">
            <div className="flex text-brand-accent">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < Math.floor(product.rating) ? "fill-current" : "text-gray-300"} />
              ))}
            </div>
            <span className="text-sm text-brand-secondary ml-2 hover:underline cursor-pointer">({product.reviews} verified ratings)</span>
          </div>

          <div className="border-t border-b border-gray-100 py-4 mb-4">
            <div className="flex items-end gap-3 mb-1">
              <span className="text-3xl font-bold text-gray-900">Ksh {product.price.toLocaleString()}</span>
              {product.oldPrice && (
                <span className="text-lg text-gray-400 line-through mb-1">Ksh {product.oldPrice.toLocaleString()}</span>
              )}
            </div>
            <div className="text-xs text-green-600 font-medium">+ Delivery from Ksh 500</div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="mb-6 flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 hover:bg-gray-100 text-gray-600 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 py-1 font-medium border-l border-r border-gray-300 min-w-[3rem] text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 hover:bg-gray-100 text-gray-600 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
            
            <button 
              onClick={() => addToCart(product, quantity)}
              className="w-full bg-brand-accent hover:bg-green-700 text-white py-3 rounded-md font-bold transition-all flex items-center justify-center gap-2"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>
          </div>

          {/* Guarantees */}
          <div className="mt-auto space-y-3 pt-4 border-t border-gray-100">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 text-brand-primary">
                <Truck size={16} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-800">Door Delivery</h4>
                <p className="text-xs text-gray-500">Delivery in 1-3 business days.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 text-brand-primary">
                <ShieldCheck size={16} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-800">Return Policy</h4>
                <p className="text-xs text-gray-500">Free return within 15 days for official store items.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details Tabs Section */}
      <div className="bg-white rounded-lg shadow-sm mt-4 overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button 
            onClick={() => setActiveTab('description')}
            className={`flex-1 py-3 text-sm font-medium text-center transition-colors ${activeTab === 'description' ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
          >
            Product Description
          </button>
          <button 
            onClick={() => setActiveTab('specifications')}
            className={`flex-1 py-3 text-sm font-medium text-center transition-colors ${activeTab === 'specifications' ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
          >
            Specifications
          </button>
          <button 
            onClick={() => setActiveTab('reviews')}
            className={`flex-1 py-3 text-sm font-medium text-center transition-colors ${activeTab === 'reviews' ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
          >
            Verified Reviews
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'description' && (
            <div className="text-sm text-gray-600 space-y-4">
              <p>Experience the latest in technology with the {product.name}. Designed to provide you with the best possible experience, this product brings together innovation and elegance.</p>
              <p>Key Features:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>High quality materials and finish.</li>
                <li>Reliable performance under various conditions.</li>
                <li>Backed by manufacturer warranty.</li>
              </ul>
            </div>
          )}
          {activeTab === 'specifications' && (
            <div className="text-sm text-gray-600">
              <table className="w-full border-collapse">
                <tbody>
                  <tr className="border-b border-gray-100"><td className="py-2 font-medium w-1/3">Brand</td><td className="py-2">{product.brand}</td></tr>
                  <tr className="border-b border-gray-100"><td className="py-2 font-medium w-1/3">Category</td><td className="py-2">{product.category}</td></tr>
                  <tr className="border-b border-gray-100"><td className="py-2 font-medium w-1/3">Weight</td><td className="py-2">1.5 kg</td></tr>
                  <tr className="border-b border-gray-100"><td className="py-2 font-medium w-1/3">Condition</td><td className="py-2">Brand New</td></tr>
                </tbody>
              </table>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="text-sm text-gray-600">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                <div>
                  <div className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                    {product.rating}/5 
                    <Star size={24} className="text-brand-accent fill-current" />
                  </div>
                  <div className="text-gray-500 mt-1">{product.reviews} ratings</div>
                </div>
              </div>
              <p className="text-center text-gray-500 py-4">No detailed reviews available yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
