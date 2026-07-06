"use client";

import { useState } from 'react';
import { User, MapPin, ShoppingBag, Heart, FileText, HelpCircle, LogOut, Package, Download } from 'lucide-react';
import Link from 'next/link';

export default function CustomerDashboard() {
  const [activeTab, setActiveTab] = useState('orders');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen bg-[#FFF8E7]">
      <h1 className="text-3xl md:text-4xl font-bold text-[#333333] mb-8">My Account</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-2">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-[#C62828] text-white rounded-full flex items-center justify-center font-bold text-xl">
              VD
            </div>
            <div>
              <h3 className="font-bold text-[#333333]">Vansh Verma</h3>
              <p className="text-xs text-gray-500">vansh@example.com</p>
            </div>
          </div>

          <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'orders' ? 'bg-[#F9A825] text-[#333333] shadow-sm' : 'text-gray-600 hover:bg-white hover:shadow-sm'}`}>
            <ShoppingBag className="w-5 h-5" /> My Orders
          </button>
          
          <button onClick={() => setActiveTab('address')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'address' ? 'bg-[#F9A825] text-[#333333] shadow-sm' : 'text-gray-600 hover:bg-white hover:shadow-sm'}`}>
            <MapPin className="w-5 h-5" /> Saved Addresses
          </button>
          
          <button onClick={() => setActiveTab('wishlist')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'wishlist' ? 'bg-[#F9A825] text-[#333333] shadow-sm' : 'text-gray-600 hover:bg-white hover:shadow-sm'}`}>
            <Heart className="w-5 h-5" /> Wishlist
          </button>
          
          <button onClick={() => setActiveTab('profile')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'profile' ? 'bg-[#F9A825] text-[#333333] shadow-sm' : 'text-gray-600 hover:bg-white hover:shadow-sm'}`}>
            <User className="w-5 h-5" /> Profile Settings
          </button>

          <button onClick={() => setActiveTab('support')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'support' ? 'bg-[#F9A825] text-[#333333] shadow-sm' : 'text-gray-600 hover:bg-white hover:shadow-sm'}`}>
            <HelpCircle className="w-5 h-5" /> Help & Support
          </button>
          
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-600 hover:bg-red-50 transition-colors mt-4">
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          {activeTab === 'orders' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h2 className="text-xl font-bold text-[#333333] mb-6">Order History & Tracking</h2>
              
              <div className="space-y-6">
                {/* Order Card */}
                <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-wrap justify-between items-center gap-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold">Order Placed</p>
                      <p className="font-bold text-[#333333]">12 July 2026</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold">Total</p>
                      <p className="font-bold text-[#333333]">₹459.50</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold">Order ID</p>
                      <p className="font-bold text-[#333333]">#ORD-7829103</p>
                    </div>
                    <button className="flex items-center gap-2 text-sm text-[#C62828] font-bold border-2 border-[#C62828] px-4 py-2 rounded-lg hover:bg-[#C62828] hover:text-white transition-colors">
                      <Download className="w-4 h-4" /> Invoice
                    </button>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex flex-col sm:flex-row gap-6 mb-2">
                      <img src="https://images.unsplash.com/photo-1611599537845-1c7ce007dadc?ixlib=rb-4.0.3&w=150&q=80" alt="Product" className="w-24 h-24 rounded-lg object-cover border border-gray-100 shadow-sm" />
                      <div className="flex-1">
                        <h4 className="font-bold text-[#333333] text-lg">Premium Turmeric Powder (250g)</h4>
                        <p className="text-gray-500 text-sm mt-1 font-medium">Qty: 2</p>
                        
                        <div className="mt-4 flex items-center gap-2">
                          <Package className="w-5 h-5 text-green-600" />
                          <span className="font-bold text-green-600">Shipped</span>
                          <span className="text-sm text-gray-500 ml-2 font-medium">Expected delivery by 15 July</span>
                        </div>
                      </div>
                      <div className="flex flex-col justify-center">
                        <Link href="/track-order" className="text-center bg-[#F9A825] hover:bg-[#e69818] text-[#333333] px-6 py-2.5 rounded-lg font-bold shadow-sm transition-colors whitespace-nowrap">Track Order</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'address' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-[#333333]">Saved Addresses</h2>
                <button className="text-sm bg-[#C62828] hover:bg-[#a02020] text-white px-4 py-2 rounded-lg font-bold shadow-sm transition-colors">+ Add New</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border-2 border-[#F9A825] rounded-xl p-6 bg-[#FFF8E7]/50 relative shadow-sm">
                  <span className="absolute top-4 right-4 bg-[#F9A825] text-xs font-bold px-3 py-1 rounded-md text-[#333333]">Default</span>
                  <h4 className="font-bold text-[#333333] mb-2 text-lg">Home</h4>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 font-medium">
                    123, Masala Street, Phase 2<br />
                    Mumbai, Maharashtra<br />
                    400001
                  </p>
                  <div className="flex gap-4">
                    <button className="text-sm text-blue-600 font-bold hover:underline">Edit</button>
                    <button className="text-sm text-red-600 font-bold hover:underline">Delete</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h2 className="text-xl font-bold text-[#333333] mb-6">My Wishlist</h2>
              <p className="text-gray-500 font-medium">Your wishlist is currently empty.</p>
              <Link href="/products" className="inline-block mt-4 text-[#C62828] font-bold hover:underline">Browse Products →</Link>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h2 className="text-xl font-bold text-[#333333] mb-6">Profile Settings</h2>
              <form className="space-y-6 max-w-md">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input type="text" defaultValue="Vansh Verma" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#C62828] transition-colors font-medium text-[#333333]" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <input type="email" defaultValue="vansh@example.com" disabled className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-500 font-medium cursor-not-allowed" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                  <input type="tel" defaultValue="+91 9876543210" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#C62828] transition-colors font-medium text-[#333333]" />
                </div>
                <button className="bg-[#C62828] hover:bg-[#a02020] text-white px-8 py-3 rounded-xl font-bold shadow-md transition-colors">Save Changes</button>
              </form>
            </div>
          )}

          {activeTab === 'support' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h2 className="text-xl font-bold text-[#333333] mb-6">Help & Support</h2>
              <p className="text-gray-600 mb-6 font-medium">Need help with an order or have a general query? Contact our support team.</p>
              <div className="space-y-4 max-w-md">
                <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                    <FileText className="w-5 h-5 text-[#C62828]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#333333]">Email Support</h4>
                    <p className="text-gray-600 text-sm mt-1">support@mrmmasala.com</p>
                  </div>
                </div>
                <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                    <HelpCircle className="w-5 h-5 text-[#F9A825]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#333333]">Phone Support</h4>
                    <p className="text-gray-600 text-sm mt-1">1800-123-4567 <span className="text-xs ml-1">(Mon-Sat, 9AM-6PM)</span></p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
