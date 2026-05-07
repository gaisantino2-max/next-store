"use client";

import React, { useState, useEffect, use } from 'react';
import FilterSidebar from '../../../components/FilterSidebar';
import ProductGrid from '../../../components/ProductGrid';
import HeroSlider from '../../../components/HeroSlider';
import { fetchProducts } from '../../../services/productService';

export default function CategoryPage({ params }) {
  const resolvedParams = use(params);
  const categoryName = resolvedParams.categoryName;
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Define custom slides based on the category
  const getCategorySlides = (name) => {
    const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
    const slides = [
      {
        title: `${formattedName} Mega Deals`,
        subtitle: `Save up to 30% on premium ${name}!`,
        bgColor: '#005a8d' // Blue
      },
      {
        title: `Best of ${formattedName}`,
        subtitle: `Shop the latest technology and top brands.`,
        bgColor: '#003d5e' // Deep Blue
      }
    ];
    
    // Add specific branding colors for certain categories
    if (name === 'laptops') slides[0].bgColor = '#1e3a8a';
    if (name === 'printers') slides[0].bgColor = '#0f172a';
    
    return slides;
  };

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const allProducts = await fetchProducts();
        // Filter products by category
        const filtered = allProducts.filter(
          p => p.category.toLowerCase().replace(/\s+/g, '-') === categoryName.toLowerCase()
        );
        setProducts(filtered);
      } catch (error) {
        console.error("Failed to load category products", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [categoryName]);

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <aside className="w-full md:w-64 flex-shrink-0">
        <FilterSidebar />
      </aside>
      <div className="flex-1">
        <HeroSlider slides={getCategorySlides(categoryName)} />
        
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-800 uppercase tracking-wide">
            {categoryName.replace(/-/g, ' ')}
          </h1>
          <span className="text-sm text-gray-500">{products.length} Items Found</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
          </div>
        ) : products.length > 0 ? (
          <ProductGrid products={products} title="" />
        ) : (
          <div className="bg-white p-20 rounded-lg shadow-sm text-center">
            <p className="text-gray-500 mb-4">No products found in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
