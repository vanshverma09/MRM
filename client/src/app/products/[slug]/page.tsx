"use client";

import { useState } from 'react';
import { Star, Minus, Plus, ShoppingCart, Heart, Share2, Info, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductDetailPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedWeight, setSelectedWeight] = useState('250g');

  const product = {
    name: 'Premium Turmeric Powder',
    price: 120,
    mrp: 150,
    discount: '20% OFF',
    rating: 4.8,
    reviews: 124,
    description: 'Our Premium Turmeric Powder is sourced from the finest farms in Salem. Ground at low temperatures to retain natural essential oils and its vibrant golden color. Perfect for all your daily culinary and health needs.',
    ingredients: '100% Pure Turmeric (Haldi)',
    weights: ['100g', '250g', '500g', '1kg'],
    nutritionalInfo: [
      { label: 'Energy', value: '312 kcal' },
      { label: 'Protein', value: '9.68 g' },
      { label: 'Carbohydrates', value: '67.14 g' },
      { label: 'Dietary Fiber', value: '22.7 g' },
    ],
    images: [
      'https://images.unsplash.com/photo-1611599537845-1c7ce007dadc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    ]
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <div className="text-sm text-gray-500 mb-8">
        Home {'>'} Products {'>'} Spices {'>'} <span className="text-[#C62828] font-medium">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column - Images */}
        <div className="flex flex-col gap-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full h-[400px] md:h-[550px] bg-white rounded-3xl overflow-hidden shadow-sm border border-[#F9A825]/20"
          >
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>
          <div className="flex gap-4">
            {product.images.map((img, idx) => (
              <div key={idx} className="w-24 h-24 rounded-2xl overflow-hidden cursor-pointer border-2 border-transparent hover:border-[#C62828] transition-colors shadow-sm">
                <img src={img} alt={`${product.name} thumbnail`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Product Info */}
        <div className="flex flex-col">
          <div className="flex justify-between items-start">
            <h1 className="text-3xl md:text-5xl font-bold text-[#333333] mb-2 tracking-tight">{product.name}</h1>
            <button className="text-gray-400 hover:text-[#C62828] transition-colors p-3 bg-white rounded-full shadow-sm mt-1">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex items-center gap-4 mb-6 mt-2">
            <div className="flex items-center bg-[#FFF8E7] px-3 py-1 rounded-full border border-[#F9A825]/30 shadow-sm">
              <Star className="w-4 h-4 text-[#F9A825] fill-current" />
              <span className="ml-1 font-bold text-[#333333] text-sm">{product.rating}</span>
            </div>
            <span className="text-gray-500 underline cursor-pointer text-sm font-medium">{product.reviews} Customer Reviews</span>
          </div>

          <div className="flex items-end gap-4 mb-6">
            <span className="text-5xl font-extrabold text-[#C62828]">₹{product.price}</span>
            <span className="text-2xl text-gray-400 line-through mb-1 font-medium">₹{product.mrp}</span>
            <span className="text-sm font-bold text-white bg-green-500 px-3 py-1.5 rounded-lg mb-2 shadow-sm">{product.discount}</span>
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed text-lg">
            {product.description}
          </p>

          {/* Weight Selection */}
          <div className="mb-8">
            <h3 className="font-bold text-[#333333] mb-3 text-lg">Select Weight</h3>
            <div className="flex flex-wrap gap-3">
              {product.weights.map((weight) => (
                <button
                  key={weight}
                  onClick={() => setSelectedWeight(weight)}
                  className={`px-6 py-3 rounded-xl font-bold border-2 transition-all ${
                    selectedWeight === weight
                      ? 'border-[#C62828] bg-[#C62828] text-white shadow-md'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-[#F9A825]'
                  }`}
                >
                  {weight}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-8">
            <h3 className="font-bold text-[#333333] mb-3 text-lg">Quantity</h3>
            <div className="flex items-center border-2 border-gray-200 rounded-xl w-fit bg-white shadow-sm">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-5 py-3 text-gray-600 hover:text-[#C62828] hover:bg-gray-50 rounded-l-xl transition-colors"
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="w-14 text-center font-bold text-lg text-[#333333]">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="px-5 py-3 text-gray-600 hover:text-[#C62828] hover:bg-gray-50 rounded-r-xl transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <button className="flex-1 bg-white border-2 border-[#C62828] text-[#C62828] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#C62828] hover:text-white transition-all flex items-center justify-center gap-2 shadow-sm">
              <ShoppingCart className="w-6 h-6" />
              Add to Cart
            </button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 bg-[#F9A825] hover:bg-[#e69818] text-[#333333] px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-md"
            >
              Buy Now
            </motion.button>
            <button className="bg-white border-2 border-gray-200 text-gray-400 p-4 rounded-xl hover:text-red-500 hover:border-red-500 hover:bg-red-50 transition-colors shadow-sm">
              <Heart className="w-7 h-7" />
            </button>
          </div>

          {/* Additional Info Accordions (Simulated) */}
          <div className="border-t-2 border-gray-200/60 pt-8 mt-2 space-y-6">
            <div>
              <h3 className="text-xl font-bold text-[#333333] flex items-center gap-2 mb-4">
                <Leaf className="w-6 h-6 text-[#F9A825]" />
                Ingredients
              </h3>
              <p className="text-gray-600 bg-white p-5 rounded-xl shadow-sm border border-gray-100 font-medium">{product.ingredients}</p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-[#333333] flex items-center gap-2 mb-4">
                <Info className="w-6 h-6 text-[#F9A825]" />
                Nutritional Information <span className="text-sm font-normal text-gray-500">(per 100g)</span>
              </h3>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {product.nutritionalInfo.map((info, idx) => (
                  <div key={idx} className={`flex justify-between p-5 ${idx !== product.nutritionalInfo.length - 1 ? 'border-b border-gray-100' : ''}`}>
                    <span className="text-gray-600 font-medium">{info.label}</span>
                    <span className="text-[#333333] font-bold">{info.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
