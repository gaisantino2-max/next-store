"use client";
import React from 'react';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

const FilterSidebar = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm w-full h-fit flex-col hidden md:flex">
      <div className="p-4 border-b border-gray-100">
        <h2 className="text-sm font-medium text-gray-800 uppercase mb-3">Category</h2>
        <ul className="space-y-1 text-sm text-gray-600">
          <li className="border-b border-gray-50 last:border-0 pb-1.5 pt-1.5 first:pt-0">
            <Link href="/category/laptops" className="hover:text-brand-primary transition-colors block w-full">Laptops</Link>
          </li>
          <li className="border-b border-gray-50 last:border-0 pb-1.5 pt-1.5">
            <Link href="/category/desktops" className="hover:text-brand-primary transition-colors block w-full">Desktops</Link>
          </li>
          <li className="border-b border-gray-50 last:border-0 pb-1.5 pt-1.5">
            <Link href="/category/all-in-one-pc" className="hover:text-brand-primary transition-colors block w-full">All-In-One PC</Link>
          </li>
          <li className="border-b border-gray-50 last:border-0 pb-1.5 pt-1.5">
            <Link href="/category/printers" className="hover:text-brand-primary transition-colors block w-full">Printers</Link>
          </li>
          <li className="border-b border-gray-50 last:border-0 pb-1.5 pt-1.5">
            <Link href="/category/projectors" className="hover:text-brand-primary transition-colors block w-full">Projectors</Link>
          </li>
          <li className="border-b border-gray-50 last:border-0 pb-1.5 pt-1.5">
            <Link href="/category/digital-camera" className="hover:text-brand-primary transition-colors block w-full">Digital Camera</Link>
          </li>
          <li className="border-b border-gray-50 last:border-0 pb-1.5 pt-1.5">
            <Link href="/category/ups-&-power-backup" className="hover:text-brand-primary transition-colors block w-full">UPS & Power Backup</Link>
          </li>
        </ul>
      </div>

      <div className="p-4 border-b border-gray-100">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-sm font-medium text-gray-800 uppercase">Price (Ksh)</h2>
          <ChevronDown size={16} className="text-gray-400" />
        </div>
        <div className="space-y-3 text-sm text-gray-600">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="price" className="text-brand-accent focus:ring-brand-accent h-4 w-4" />
            <span>Under Ksh 5,000</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="price" className="text-brand-accent focus:ring-brand-accent h-4 w-4" />
            <span>Ksh 5,000 - Ksh 10,000</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="price" className="text-brand-accent focus:ring-brand-accent h-4 w-4" />
            <span>Ksh 10,000 - Ksh 50,000</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="price" className="text-brand-accent focus:ring-brand-accent h-4 w-4" />
            <span>Over Ksh 50,000</span>
          </label>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <input type="number" placeholder="Min" className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-brand-primary" />
          <span className="text-gray-400">-</span>
          <input type="number" placeholder="Max" className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-brand-primary" />
          <button className="bg-green-600 text-white px-3 py-1 rounded text-xs font-bold hover:bg-green-800 transition-colors">GO</button>
        </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-sm font-medium text-gray-800 uppercase">Brand</h2>
          <ChevronDown size={16} className="text-gray-400" />
        </div>
        <div className="space-y-3 text-sm text-gray-600 max-h-48 overflow-y-auto">
          {['Samsung', 'Apple', 'Sony', 'Nike', 'Dell', 'LG', 'Casio'].map((brand, i) => (
            <label key={i} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="text-brand-accent focus:ring-brand-accent rounded h-4 w-4" />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
