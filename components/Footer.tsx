import Link from "next/link";
import { Tv, Globe, Share2, Mail, Rss, Phone, MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const SHOP_LINKS = ["All TVs", "4K Smart TVs", "OLED TVs", "QLED TVs", "Gaming TVs", "Budget TVs"];
const BRAND_LINKS = ["Samsung", "LG", "Sony", "TCL", "Hisense", "Vizio"];
const SUPPORT_LINKS = ["Track Order", "My Account", "Contact Us", "Returns & Warranty", "FAQ", "Store Locator"];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      {/* Top bar */}
      <div className="border-b border-gray-800">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm">
            <Phone className="size-4 text-blue-400 flex-shrink-0" />
            <span>Free shipping on all orders over <strong className="text-white">$299</strong></span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="size-4 text-blue-400 flex-shrink-0" />
            <span>30-day hassle-free returns</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm">
            <Mail className="size-4 text-blue-400 flex-shrink-0" />
            <span>support@tvshop.com</span>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5 w-fit">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Tv className="size-4 text-white" />
              </div>
              <span className="font-extrabold text-lg text-white">TV Shop</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Premium televisions from the world&apos;s top brands. Find your perfect screen today.
            </p>
            <div className="flex gap-3">
              {[Globe, Share2, Mail, Rss].map((Icon, i) => (
                <button
                  key={i}
                  className="size-8 flex items-center justify-center rounded-lg bg-gray-800 hover:bg-blue-600 hover:text-white transition-all duration-200"
                  aria-label="Social link"
                >
                  <Icon className="size-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-bold mb-4 text-xs uppercase tracking-widest">Shop</h4>
            <ul className="space-y-2.5">
              {SHOP_LINKS.map((label) => (
                <li key={label}>
                  <Link
                    href="/products"
                    className="text-sm hover:text-white hover:translate-x-1 transition-all duration-150 inline-block"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4 className="text-white font-bold mb-4 text-xs uppercase tracking-widest">Brands</h4>
            <ul className="space-y-2.5">
              {BRAND_LINKS.map((label) => (
                <li key={label}>
                  <Link
                    href="/products"
                    className="text-sm hover:text-white hover:translate-x-1 transition-all duration-150 inline-block"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-4 text-xs uppercase tracking-widest">Support</h4>
            <ul className="space-y-2.5">
              {SUPPORT_LINKS.map((label) => (
                <li key={label}>
                  <Link
                    href={label === "Track Order" ? "/orders" : label === "My Account" ? "/profile" : "/products"}
                    className="text-sm hover:text-white hover:translate-x-1 transition-all duration-150 inline-block"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-gray-800 mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-600">
          <p>© 2026 TV Shop. All rights reserved.</p>
          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((label) => (
              <span key={label} className="hover:text-gray-300 cursor-pointer transition-colors">
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
