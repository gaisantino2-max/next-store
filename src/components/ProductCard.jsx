"use client";
import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';

const ProductCard = React.memo(function ProductCard({ product }) {
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <Link
      href={`/product/${product.id}`}
      className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full relative"
    >
      {/* Discount Badge */}
      {product.discount && (
        <div className="absolute top-2 right-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded z-10">
          -{product.discount}%
        </div>
      )}

      {/* Image Container */}
      <div className="relative pt-[100%] bg-gray-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          width="400"
          height="400"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Product Details */}
      <div className="p-3 flex flex-col grow">
        <h3 className="text-sm text-gray-800 font-medium line-clamp-2 mb-1 group-hover:text-brand-primary transition-colors">
          {product.name}
        </h3>

        <div className="mt-auto">
          {/* Stars */}
          <div className="flex items-center gap-1 mb-1">
            <div className="flex text-brand-accent">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className={i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg font-bold text-gray-900">Ksh {product.price.toLocaleString()}</span>
            {product.oldPrice && (
              <span className="text-sm text-gray-400 line-through">Ksh {product.oldPrice.toLocaleString()}</span>
            )}
          </div>

          {/* Add to Cart button - always visible on mobile, hover on desktop */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-green-600 hover:bg-green-800 text-white py-1.5 rounded text-sm font-medium transition-colors flex items-center justify-center gap-1"
          >
            <ShoppingCart size={14} />
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
});

export default ProductCard;
