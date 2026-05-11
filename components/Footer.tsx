import Link from "next/link";
import { Tv, Globe, Share2, Mail, Rss } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 text-white font-bold text-xl mb-4">
              <Tv className="size-6 text-blue-400" />
              <span>TV Shop</span>
            </div>
            <p className="text-sm mb-4">
              Premium televisions from the world's top brands. Find your perfect screen today.
            </p>
            <div className="flex gap-4">
              <Globe className="size-5 hover:text-white cursor-pointer transition-colors" />
              <Share2 className="size-5 hover:text-white cursor-pointer transition-colors" />
              <Mail className="size-5 hover:text-white cursor-pointer transition-colors" />
              <Rss className="size-5 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-white transition-colors">All TVs</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">4K Smart TVs</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">OLED TVs</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Gaming TVs</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Budget TVs</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Brands</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-white transition-colors">Samsung</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">LG</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Sony</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">TCL</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Hisense</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/orders" className="hover:text-white transition-colors">Track Order</Link></li>
              <li><Link href="/profile" className="hover:text-white transition-colors">My Account</Link></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">Contact Us</span></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">Returns &amp; Warranty</span></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">FAQ</span></li>
            </ul>
          </div>
        </div>
        <Separator className="bg-gray-700 mb-6" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-sm text-gray-500">
          <p>© 2026 TV Shop. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
