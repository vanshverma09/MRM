import Link from 'next/link';
import { ShoppingCart, User, Search, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-[#FFF8E7] border-b border-[#F9A825]/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-3xl font-bold text-[#C62828] tracking-tight">MRM<span className="text-[#F9A825]">Masala</span></span>
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-[#C62828] font-medium hover:text-[#F9A825] transition-colors">Home</Link>
            <Link href="/products" className="text-[#C62828] font-medium hover:text-[#F9A825] transition-colors">Products</Link>
            <Link href="/categories" className="text-[#C62828] font-medium hover:text-[#F9A825] transition-colors">Categories</Link>
            <Link href="/offers" className="text-[#C62828] font-medium hover:text-[#F9A825] transition-colors">Offers</Link>
            <Link href="/recipes" className="text-[#C62828] font-medium hover:text-[#F9A825] transition-colors">Recipes</Link>
          </div>

          <div className="flex items-center space-x-5">
            <button className="text-[#C62828] hover:text-[#F9A825] transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link href="/profile" className="text-[#C62828] hover:text-[#F9A825] transition-colors">
              <User className="w-5 h-5" />
            </Link>
            <Link href="/cart" className="text-[#C62828] hover:text-[#F9A825] transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 bg-[#C62828] text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">3</span>
            </Link>
            <button className="md:hidden text-[#C62828]">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
