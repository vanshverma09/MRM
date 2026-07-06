import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#C62828] text-[#FFF8E7] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-4"><span className="text-white">MRM</span><span className="text-[#F9A825]">Masala</span></h3>
            <p className="text-sm opacity-90 leading-relaxed">
              Bringing authentic, premium Indian spices directly from the farms to your kitchen. Taste the heritage.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#F9A825]">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Products</Link></li>
              <li><Link href="/offers" className="hover:text-white transition-colors">Special Offers</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#F9A825]">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/track-order" className="hover:text-white transition-colors">Track Order</Link></li>
              <li><Link href="/refund" className="hover:text-white transition-colors">Refund Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#F9A825]">Newsletter</h4>
            <p className="text-sm opacity-90 mb-4">Subscribe for recipes and offers.</p>
            <div className="flex">
              <input type="email" placeholder="Email Address" className="px-3 py-2 w-full text-black rounded-l-md outline-none" />
              <button className="bg-[#F9A825] text-[#C62828] px-4 py-2 rounded-r-md font-semibold hover:bg-white transition-colors">Join</button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20 mt-12 pt-8 text-center text-sm opacity-75">
          © {new Date().getFullYear()} MRM-Masala. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
