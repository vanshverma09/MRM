"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Star, ArrowRight, ShieldCheck, Truck, Leaf, ThumbsUp } from 'lucide-react';

export default function HomePage() {
  const categories = [
    { name: 'Powdered Spices', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { name: 'Blended Masalas', image: 'https://images.unsplash.com/photo-1599909697964-b040bf5b741a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { name: 'Whole Spices', image: 'https://images.unsplash.com/photo-1611599537845-1c7ce007dadc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { name: 'Combo Packs', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  ];

  const products = [
    { name: 'Premium Turmeric Powder', price: '₹120', rating: 4.8 },
    { name: 'Special Garam Masala', price: '₹150', rating: 4.9 },
    { name: 'Kashmiri Red Chilli', price: '₹200', rating: 4.7 },
    { name: 'Coriander Powder', price: '₹110', rating: 4.6 },
  ];

  const features = [
    { icon: <Leaf className="w-8 h-8 text-[#F9A825]" />, title: '100% Natural', desc: 'No artificial colors or preservatives' },
    { icon: <ShieldCheck className="w-8 h-8 text-[#F9A825]" />, title: 'Premium Quality', desc: 'Sourced from the best farms' },
    { icon: <Truck className="w-8 h-8 text-[#F9A825]" />, title: 'Fast Delivery', desc: 'Nationwide reliable shipping' },
    { icon: <ThumbsUp className="w-8 h-8 text-[#F9A825]" />, title: 'Trusted Brand', desc: 'Loved by thousands of homes' },
  ];

  const reviews = [
    { name: 'Anjali S.', text: 'The Garam Masala completely transformed my curries! So fresh and aromatic.' },
    { name: 'Rahul K.', text: 'Authentic taste. The packaging keeps the spices fresh for months.' },
    { name: 'Meera P.', text: 'Best turmeric powder I have used. Highly recommended for daily use.' },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Banner */}
      <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <img src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Spices" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-20 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg"
          >
            The Essence of <span className="text-[#F9A825]">India</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl mb-8 max-w-2xl mx-auto drop-shadow-md text-gray-200"
          >
            Elevate your cooking with our premium, hand-picked authentic spices.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link href="/products" className="bg-[#C62828] hover:bg-[#a02020] text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-xl hover:shadow-2xl">
              Shop Now
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#C62828] mb-4">Shop by Category</h2>
          <div className="w-24 h-1 bg-[#F9A825] mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {categories.map((cat, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="group cursor-pointer rounded-2xl overflow-hidden shadow-lg relative h-64"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                <h3 className="text-white text-2xl font-bold group-hover:text-[#F9A825] transition-colors">{cat.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 px-4 md:px-8 bg-white w-full">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#C62828] mb-4">Best Sellers</h2>
              <div className="w-24 h-1 bg-[#F9A825] rounded-full" />
            </div>
            <Link href="/products" className="hidden md:flex items-center text-[#C62828] font-semibold hover:text-[#F9A825] transition-colors">
              View All <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((prod, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5 }}
                className="bg-[#FFF8E7] rounded-2xl p-4 shadow-md border border-[#F9A825]/20 flex flex-col group"
              >
                <div className="h-48 rounded-xl bg-gray-200 mb-4 overflow-hidden relative">
                   <img src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-[#333333] mb-2">{prod.name}</h3>
                  <div className="flex items-center mb-2">
                    <Star className="w-4 h-4 text-[#F9A825] fill-current" />
                    <span className="ml-1 text-sm font-medium text-gray-600">{prod.rating}</span>
                  </div>
                  <p className="text-xl font-bold text-[#C62828]">{prod.price}</p>
                </div>
                <button className="w-full mt-4 bg-white border-2 border-[#C62828] text-[#C62828] hover:bg-[#C62828] hover:text-white py-2 rounded-lg font-semibold transition-colors">
                  Add to Cart
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose MRM */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#C62828] mb-4">Why Choose MRM Masala?</h2>
          <div className="w-24 h-1 bg-[#F9A825] mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-[#FFF8E7] rounded-full flex items-center justify-center mb-6">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-[#C62828] mb-2">{feat.title}</h3>
              <p className="text-gray-600">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recipes Teaser Section */}
      <section className="py-20 px-4 md:px-8 bg-white w-full">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
             <img src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Indian Recipe" className="rounded-2xl shadow-xl" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-[#C62828] mb-6">Explore Our Recipes</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Discover authentic Indian recipes tailored specifically for our spice blends. From classic Butter Chicken to mouth-watering Biryani, learn the secrets of perfect flavor.
            </p>
            <Link href="/recipes" className="inline-flex items-center text-lg font-semibold text-[#C62828] border-b-2 border-[#C62828] pb-1 hover:text-[#F9A825] hover:border-[#F9A825] transition-colors">
              View Recipes <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 px-4 md:px-8 bg-[#C62828] text-white w-full">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <div className="w-24 h-1 bg-[#F9A825] mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((rev, i) => (
              <div key={i} className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 text-[#F9A825] fill-current" />)}
                </div>
                <p className="text-lg italic mb-6">"{rev.text}"</p>
                <p className="font-bold text-[#F9A825]">- {rev.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-4 md:px-8 max-w-3xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#C62828] mb-4">Frequently Asked Questions</h2>
          <div className="w-24 h-1 bg-[#F9A825] mx-auto rounded-full" />
        </div>
        <div className="space-y-4">
          {[
            'Are your spices 100% natural without preservatives?', 
            'Do you ship internationally?', 
            'How long do the spices stay fresh?'
          ].map((q, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:border-[#F9A825] transition-colors">
              <h3 className="font-bold text-lg text-[#333333] flex justify-between items-center">
                {q}
                <span className="text-[#C62828] text-2xl">+</span>
              </h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
