"use client";

import React, { useState, useEffect } from 'react';
import FilterSidebar from '../components/FilterSidebar';
import ProductGrid from '../components/ProductGrid';
import HeroSlider from '../components/HeroSlider';
import { fetchProducts } from '../services/productService';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const homeSlides = [
    {
      title: "Super Mega Sale",
      subtitle: "Up to 40% off on all electronics!",
      bgColor: "#005a8d"
    },
    {
      title: "New Technology Arrivals",
      subtitle: "Discover the latest gadgets and accessories.",
      bgColor: "#003d5e"
    },
    {
      title: "Free Delivery in Kenya",
      subtitle: "On all orders above Ksh 50,000",
      bgColor: "#166534"
    }
  ];

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await fetchProducts();
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Failed to load products", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <aside className="w-full md:w-64 flex-shrink-0">
        <FilterSidebar />
      </aside>
      <div className="flex-1">
        <HeroSlider slides={homeSlides} />
        
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
          </div>
        ) : (
          <>
            <ProductGrid products={products.slice(0, 4)} title="Top Selling Items" />
            <ProductGrid products={[...products].reverse().slice(0, 4)} title="New Arrivals" />
          </>
        )}
      </div>
    </div>
  );
}
