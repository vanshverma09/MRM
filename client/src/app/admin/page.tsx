"use client";

import { BarChart3, Package, Users, ShoppingBag, Tag, IndianRupee, Clock, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  return (
    <div className="flex min-h-[90vh] bg-gray-50 border-t border-gray-200">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-[#333333]">Management</h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 bg-[#F9A825]/20 text-[#333333] font-bold px-4 py-3 rounded-lg transition-colors">
            <BarChart3 className="w-5 h-5 text-[#F9A825]" />
            Dashboard
          </Link>
          <Link href="/admin/products" className="flex items-center gap-3 text-gray-600 font-medium px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors">
            <Package className="w-5 h-5" />
            Products
          </Link>
          <Link href="/admin/orders" className="flex items-center gap-3 text-gray-600 font-medium px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors">
            <ShoppingBag className="w-5 h-5" />
            Orders
          </Link>
          <Link href="/admin/customers" className="flex items-center gap-3 text-gray-600 font-medium px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors">
            <Users className="w-5 h-5" />
            Customers
          </Link>
          <Link href="/admin/coupons" className="flex items-center gap-3 text-gray-600 font-medium px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors">
            <Tag className="w-5 h-5" />
            Coupons
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-[#333333]">Analytics Overview</h1>
          <button className="bg-[#C62828] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#a02020] transition-colors shadow-md">
            + Add New Product
          </button>
        </div>

        {/* Analytics Widgets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center shrink-0">
              <IndianRupee className="w-7 h-7 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium mb-1">Total Revenue</p>
              <h3 className="text-2xl font-extrabold text-[#333333]">₹1,24,500</h3>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-7 h-7 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium mb-1">Total Orders</p>
              <h3 className="text-2xl font-extrabold text-[#333333]">450</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
              <Clock className="w-7 h-7 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium mb-1">Pending Orders</p>
              <h3 className="text-2xl font-extrabold text-[#333333]">24</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
              <CheckCircle className="w-7 h-7 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium mb-1">Delivered Orders</p>
              <h3 className="text-2xl font-extrabold text-[#333333]">412</h3>
            </div>
          </div>
        </div>

        {/* Recent Orders & Inventory */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white">
              <h3 className="text-xl font-bold text-[#333333]">Recent Orders</h3>
              <Link href="/admin/orders" className="text-sm text-[#C62828] font-bold hover:underline">View All</Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-gray-600 text-sm border-b border-gray-100">
                  <tr>
                    <th className="p-4 font-semibold">Order ID</th>
                    <th className="p-4 font-semibold">Customer</th>
                    <th className="p-4 font-semibold">Date</th>
                    <th className="p-4 font-semibold">Status</th>
                    <th className="p-4 font-semibold">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 text-sm font-bold text-[#333333]">#ORD-001</td>
                    <td className="p-4 text-sm text-gray-600 font-medium">Rahul Sharma</td>
                    <td className="p-4 text-sm text-gray-500">Today, 10:23 AM</td>
                    <td className="p-4"><span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold border border-orange-200">Pending</span></td>
                    <td className="p-4 text-sm font-bold text-[#C62828]">₹450</td>
                  </tr>
                  <tr className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 text-sm font-bold text-[#333333]">#ORD-002</td>
                    <td className="p-4 text-sm text-gray-600 font-medium">Anjali Patel</td>
                    <td className="p-4 text-sm text-gray-500">Yesterday, 04:12 PM</td>
                    <td className="p-4"><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-200">Delivered</span></td>
                    <td className="p-4 text-sm font-bold text-[#C62828]">₹1,200</td>
                  </tr>
                  <tr className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 text-sm font-bold text-[#333333]">#ORD-003</td>
                    <td className="p-4 text-sm text-gray-600 font-medium">Amit Kumar</td>
                    <td className="p-4 text-sm text-gray-500">Yesterday, 02:45 PM</td>
                    <td className="p-4"><span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold border border-blue-200">Shipped</span></td>
                    <td className="p-4 text-sm font-bold text-[#C62828]">₹340</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-[#333333]">Low Stock Inventory</h3>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl overflow-hidden shadow-sm">
                    <img src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Spice" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#333333]">Premium Turmeric</h4>
                    <p className="text-xs text-orange-500 font-bold mt-1">Only 5 left</p>
                  </div>
                </div>
                <button className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg font-medium transition-colors">Edit</button>
              </div>
              
              <div className="flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl overflow-hidden shadow-sm">
                    <img src="https://images.unsplash.com/photo-1599909697964-b040bf5b741a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Spice" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#333333]">Garam Masala</h4>
                    <p className="text-xs text-red-500 font-bold mt-1">Out of Stock!</p>
                  </div>
                </div>
                <button className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg font-medium transition-colors">Edit</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
