import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 px-8 max-w-7xl mx-auto w-full">
      <div className="text-2xl font-bold font-display">Seashi</div>
      <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
        <Link href="#" className="text-black">Home</Link>
        <Link href="#" className="hover:text-black transition-colors">About Us</Link>
        <Link href="#" className="hover:text-black transition-colors">Service</Link>
        <Link href="#" className="hover:text-black transition-colors">Blog</Link>
        <Link href="#" className="hover:text-black transition-colors">Contact Us</Link>
      </div>
      <button className="bg-[#4A90E2] hover:bg-[#3A80D2] text-white px-6 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 transition-colors">
        Travel Now <ArrowRight className="w-4 h-4" />
      </button>
    </nav>
  );
}
