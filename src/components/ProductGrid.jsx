"use client";
import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = React.memo(({ products, title }) => (
  <div className="w-full bg-white rounded-lg shadow-sm p-4 mb-6">
    {title && (
      <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-800">{title}</h2>
        <button className="text-sm text-brand-primary font-medium hover:underline">
          See All &gt;
        </button>
      </div>
    )}
    
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </div>
));

export default ProductGrid;
