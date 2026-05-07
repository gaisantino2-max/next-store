"use client";

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSearch } from '../../context/SearchContext';
import ProductCard from '../../components/ProductCard';
import { Search as SearchIcon } from 'lucide-react';
import { products as mockProducts } from '../../data/mockData';

export default function SearchResults() {
  const searchParams = useSearchParams();
  const { searchQuery, setSearchQuery } = useSearch();
  const [results, setResults] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const q = searchParams.get('q') || '';
    setQuery(q);
    if (q.trim()) {
      setSearchQuery(q);
      const lower = q.toLowerCase();
      const filtered = mockProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(lower) ||
          p.brand.toLowerCase().includes(lower) ||
          p.category.toLowerCase().includes(lower)
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [searchParams]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {results.length > 0 ? (
            <>
              Search results for "<span className="text-green-600">{query}</span>"
            </>
          ) : query ? (
            <>
              No results for "<span className="text-gray-600">{query}</span>"
            </>
          ) : (
            'Search Products'
          )}
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          {results.length} {results.length === 1 ? 'product' : 'products'} found
        </p>
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : query ? (
        <div className="text-center py-20">
          <SearchIcon className="mx-auto text-gray-300 mb-4" size={64} />
          <p className="text-lg text-gray-500">No products match your search.</p>
          <p className="text-sm text-gray-400 mt-2">Try different keywords or browse our categories.</p>
        </div>
      ) : (
        <div className="text-center py-20">
          <SearchIcon className="mx-auto text-gray-300 mb-4" size={64} />
          <p className="text-lg text-gray-500">Type something in the search bar to get started.</p>
        </div>
      )}
    </div>
  );
}
