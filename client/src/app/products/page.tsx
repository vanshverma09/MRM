"use client";

import { useState } from 'react';
import { Search, Filter, ChevronDown, Star } from 'lucide-react';
import Link from 'next/link';

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const products = [
    { id: 1, name: 'Premium Turmeric Powder', price: 120, rating: 4.8, badge: 'Best Seller', image: 'https://images.unsplash.com/photo-1611599537845-1c7ce007dadc?auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Special Garam Masala', price: 150, rating: 4.9, badge: '', image: 'https://images.unsplash.com/photo-1599909697964-b040bf5b741a?auto=format&fit=crop&w=400&q=80' },
    { id: 3, name: 'Kashmiri Red Chilli', price: 200, rating: 4.7, badge: 'New Arrival', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80' },
    { id: 4, name: 'Coriander Powder', price: 110, rating: 4.6, badge: '', image: 'https://images.unsplash.com/photo-1611599537845-1c7ce007dadc?auto=format&fit=crop&w=400&q=80' },
    { id: 5, name: 'Cumin Seeds (Jeera)', price: 180, rating: 4.5, badge: 'Offer', image: 'https://images.unsplash.com/photo-1599909697964-b040bf5b741a?auto=format&fit=crop&w=400&q=80' },
    { id: 6, name: 'Black Pepper Powder', price: 250, rating: 4.9, badge: '', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#C62828] mb-2">Our Spices</h1>
          <p className="text-gray-500 font-medium">Discover authentic flavors for your kitchen</p>
        </div>
        
        <div className="w-full md:w-96 relative">
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:border-[#F9A825] transition-colors bg-white shadow-sm font-medium"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-64 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-6 border-b pb-4">
              <Filter className="w-5 h-5 text-[#C62828]" />
              <h3 className="font-bold text-[#333333] text-lg">Filters</h3>
            </div>
            
            {/* Categories */}
            <div className="mb-6">
              <h4 className="font-bold text-gray-700 mb-3">Categories</h4>
              <div className="space-y-3">
                {['All Spices', 'Powdered Spices', 'Blended Masalas', 'Whole Spices', 'Combo Packs'].map((cat, i) => (
                  <label key={i} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 text-[#C62828] rounded border-gray-300 focus:ring-[#C62828]" />
                    <span className="text-gray-600 font-medium group-hover:text-[#C62828] transition-colors">{cat}</span>
                  </label>
                ))}
              </div>
            </div>
            
            {/* Price Range */}
            <div>
              <h4 className="font-bold text-gray-700 mb-3">Price Range</h4>
              <input type="range" min="0" max="1000" className="w-full accent-[#C62828] cursor-pointer" />
              <div className="flex justify-between text-sm text-gray-500 mt-2 font-bold">
                <span>₹0</span>
                <span>₹1000+</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {/* Sort Bar */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex justify-between items-center">
            <span className="text-gray-500 font-bold">Showing {products.length} products</span>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-sm font-medium">Sort by:</span>
              <button className="flex items-center gap-1 font-bold text-[#333333] hover:text-[#C62828] transition-colors">
                Popularity <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {products.map((prod) => (
              <Link href={`/products/turmeric-powder`} key={prod.id}>
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group relative flex flex-col h-full">
                  {prod.badge && (
                    <span className={`absolute top-6 left-6 z-10 px-3 py-1 text-xs font-bold text-white rounded-md shadow-sm ${
                      prod.badge === 'New Arrival' ? 'bg-blue-500' : 
                      prod.badge === 'Offer' ? 'bg-green-500' : 'bg-[#F9A825] text-black'
                    }`}>
                      {prod.badge}
                    </span>
                  )}
                  <div className="h-48 rounded-xl bg-gray-100 mb-4 overflow-hidden">
                    <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-[#333333] mb-2">{prod.name}</h3>
                    <div className="flex items-center mb-2">
                      <Star className="w-4 h-4 text-[#F9A825] fill-current" />
                      <span className="ml-1 text-sm font-bold text-gray-600">{prod.rating}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xl font-extrabold text-[#C62828]">₹{prod.price}</p>
                    <button className="text-sm font-bold text-[#C62828] hover:text-white border-2 border-[#C62828] hover:bg-[#C62828] px-4 py-1.5 rounded-lg transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
