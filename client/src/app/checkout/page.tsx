"use client";

import { useState } from 'react';
import { CreditCard, Banknote, ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState('online');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen bg-[#FFF8E7]">
      <h1 className="text-3xl md:text-4xl font-bold text-[#333333] mb-8">Checkout</h1>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left Column - Forms */}
        <div className="flex-1 space-y-8">
          
          {/* Shipping Details */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#333333] mb-6 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-[#C62828]" />
              Shipping Details
            </h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#C62828] transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input type="tel" placeholder="+91 98765 43210" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#C62828] transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input type="email" placeholder="john@example.com" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#C62828] transition-colors" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Complete Address</label>
                <textarea rows={3} placeholder="House/Flat No, Street, Landmark" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#C62828] transition-colors resize-none"></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                  <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#C62828] bg-white transition-colors">
                    <option>Select State</option>
                    <option>Maharashtra</option>
                    <option>Delhi</option>
                    <option>Karnataka</option>
                    <option>Gujarat</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                  <input type="text" placeholder="Mumbai" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#C62828] transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">PIN Code</label>
                  <input type="text" placeholder="400001" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#C62828] transition-colors" />
                </div>
              </div>
            </form>
          </div>

          {/* Payment Options */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#333333] mb-6 flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-[#C62828]" />
              Payment Method
            </h2>

            <div className="space-y-4">
              <label 
                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'online' ? 'border-[#C62828] bg-red-50/50' : 'border-gray-200 hover:border-[#F9A825]'}`}
                onClick={() => setPaymentMethod('online')}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'online' ? 'border-[#C62828]' : 'border-gray-300'}`}>
                    {paymentMethod === 'online' && <div className="w-3 h-3 bg-[#C62828] rounded-full" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#333333]">Pay Online (Razorpay)</h3>
                    <p className="text-sm text-gray-500">Credit/Debit Cards, UPI, NetBanking</p>
                  </div>
                </div>
                <CreditCard className={`w-6 h-6 ${paymentMethod === 'online' ? 'text-[#C62828]' : 'text-gray-400'}`} />
              </label>

              <label 
                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-[#C62828] bg-red-50/50' : 'border-gray-200 hover:border-[#F9A825]'}`}
                onClick={() => setPaymentMethod('cod')}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-[#C62828]' : 'border-gray-300'}`}>
                    {paymentMethod === 'cod' && <div className="w-3 h-3 bg-[#C62828] rounded-full" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#333333]">Cash on Delivery</h3>
                    <p className="text-sm text-gray-500">Pay at your doorstep when you receive the order</p>
                  </div>
                </div>
                <Banknote className={`w-6 h-6 ${paymentMethod === 'cod' ? 'text-[#C62828]' : 'text-gray-400'}`} />
              </label>
            </div>
          </div>
        </div>

        {/* Right Column - Order Summary */}
        <div className="w-full lg:w-[400px]">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-28">
            <h2 className="text-xl font-bold text-[#333333] mb-6 border-b pb-4">Order Summary</h2>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1611599537845-1c7ce007dadc?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Item" className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold text-sm text-[#333333]">Premium Turmeric Powder</h4>
                  <p className="text-xs text-gray-500">Qty: 2 x 250g</p>
                </div>
                <span className="font-bold text-[#333333]">₹240</span>
              </div>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1599909697964-b040bf5b741a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Item" className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold text-sm text-[#333333]">Special Garam Masala</h4>
                  <p className="text-xs text-gray-500">Qty: 1 x 100g</p>
                </div>
                <span className="font-bold text-[#333333]">₹150</span>
              </div>
            </div>

            {/* Calculations */}
            <div className="space-y-4 mb-6 text-gray-600 border-t border-gray-100 pt-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[#333333]">₹390.00</span>
              </div>
              <div className="flex justify-between">
                <span>GST (5%)</span>
                <span className="font-bold text-[#333333]">₹19.50</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="font-bold text-[#333333]">₹50.00</span>
              </div>
            </div>

            {/* Grand Total */}
            <div className="border-t border-gray-200 pt-6 mb-8">
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold text-[#333333]">Payable Amount</span>
                <span className="text-3xl font-extrabold text-[#C62828]">₹459.50</span>
              </div>
            </div>

            <button className="w-full bg-[#F9A825] hover:bg-[#e69818] text-[#333333] py-4 rounded-xl font-bold text-lg transition-all shadow-md flex items-center justify-center gap-2 mb-4">
              {paymentMethod === 'online' ? 'Pay Now with Razorpay' : 'Place COD Order'}
              <CheckCircle2 className="w-5 h-5" />
            </button>
            
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <ShieldCheck className="w-4 h-4 text-green-600" />
              <span>100% Secure Payments</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
