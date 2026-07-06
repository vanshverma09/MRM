"use client";

import { useState } from 'react';
import { Minus, Plus, Trash2, ArrowRight, Tag } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Premium Turmeric Powder',
      weight: '250g',
      price: 120,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1611599537845-1c7ce007dadc?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 2,
      name: 'Special Garam Masala',
      weight: '100g',
      price: 150,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1599909697964-b040bf5b741a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    }
  ]);
  const [couponCode, setCouponCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(cartItems.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'MASALA20') {
      setDiscountApplied(true);
    }
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const gst = subtotal * 0.05; // 5% GST on spices
  const deliveryCharge = subtotal > 500 ? 0 : 50;
  const discountAmount = discountApplied ? subtotal * 0.2 : 0; // 20% discount
  const grandTotal = subtotal + gst + deliveryCharge - discountAmount;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      <h1 className="text-3xl md:text-4xl font-bold text-[#333333] mb-8">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">Your cart is empty</h2>
          <Link href="/products" className="inline-block bg-[#C62828] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#a02020] transition-colors">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Cart Items */}
          <div className="flex-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-[#333333] mb-6 border-b pb-4">Cart Items ({cartItems.length})</h2>
              
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                    <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl shadow-sm" />
                    
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="font-bold text-lg text-[#333333]">{item.name}</h3>
                      <p className="text-gray-500 text-sm mb-2">Weight: {item.weight}</p>
                      <p className="font-bold text-[#C62828] text-xl">₹{item.price}</p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center border-2 border-gray-200 rounded-xl bg-white shadow-sm">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 text-gray-600 hover:text-[#C62828] hover:bg-gray-50 rounded-l-xl transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center font-bold text-[#333333]">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 text-gray-600 hover:text-[#C62828] hover:bg-gray-50 rounded-r-xl transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-[400px]">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-28">
              <h2 className="text-xl font-bold text-[#333333] mb-6 border-b pb-4">Order Summary</h2>

              {/* Coupon Section */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Coupon Code" 
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full pl-9 pr-3 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#C62828] transition-colors"
                    />
                  </div>
                  <button 
                    onClick={handleApplyCoupon}
                    className="bg-gray-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {discountApplied && <p className="text-green-600 text-sm font-medium mt-2">Coupon MASALA20 applied successfully!</p>}
                {!discountApplied && couponCode && <p className="text-gray-500 text-xs mt-2">Try code: MASALA20</p>}
              </div>

              {/* Calculations */}
              <div className="space-y-4 mb-6 text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#333333]">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (5%)</span>
                  <span className="font-bold text-[#333333]">₹{gst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span className="font-bold text-[#333333]">{deliveryCharge === 0 ? <span className="text-green-600">Free</span> : `₹${deliveryCharge.toFixed(2)}`}</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-green-600 border-t border-gray-100 pt-4 mt-2">
                    <span>Discount (20%)</span>
                    <span className="font-bold">-₹{discountAmount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              {/* Grand Total */}
              <div className="border-t border-gray-200 pt-6 mb-8">
                <div className="flex justify-between items-end">
                  <span className="text-lg font-bold text-[#333333]">Grand Total</span>
                  <span className="text-3xl font-extrabold text-[#C62828]">₹{grandTotal.toFixed(2)}</span>
                </div>
                <p className="text-sm text-gray-500 text-right mt-1">inclusive of all taxes</p>
              </div>

              <Link href="/checkout" className="w-full bg-[#F9A825] hover:bg-[#e69818] text-[#333333] py-4 rounded-xl font-bold text-lg transition-all shadow-md flex items-center justify-center gap-2">
                Proceed to Checkout
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
