import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import { TV } from "@/lib/api";
import { fillProducts } from "@/components/home/tvImages";
import CategoryStrip from "@/components/home/CategoryStrip";
import HeroSection from "@/components/home/HeroSection";
import DealCard from "@/components/home/DealCard";
import RelatedCard from "@/components/home/RelatedCard";
import SidebarSection from "@/components/home/SidebarSection";
import BrandsGrid from "@/components/home/BrandsGrid";
import PromoCards from "@/components/home/PromoCards";

async function getProducts(): Promise<TV[]> {
  try {
    const res = await fetch("http://localhost:8000/api/products?skip=0&limit=20", {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const raw = await getProducts();
  const products = fillProducts(raw, 20);

  const isEmpty = products.length === 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-6 flex flex-col gap-5">
        {/* Search bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-4 py-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors flex-shrink-0">
              <Search className="size-4 text-gray-600" />
            </Link>
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-gray-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search your TV by brand, size, or resolution..."
                className="w-full h-10 pl-10 pr-4 bg-gray-50 rounded-full text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-blue-200 transition-all"
              />
            </div>
            <Link
              href="/products"
              className="flex-shrink-0 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 h-10 rounded-full flex items-center transition-colors"
            >
              Search
            </Link>
          </div>
        </div>

        {/* Category strip */}
        <CategoryStrip />

        {isEmpty ? (
          <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-gray-100">
            <p className="text-gray-500 text-lg mb-2">Backend not connected</p>
            <p className="text-gray-400 text-sm">
              Start the backend:{" "}
              <code className="bg-gray-100 px-2 py-0.5 rounded text-xs">
                cd backend && uvicorn app.main:app
              </code>
            </p>
          </div>
        ) : (
          /* 2-column grid */
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
            {/* ─── LEFT COLUMN ─── */}
            <div className="space-y-6 min-w-0">
              {/* Hero banner */}
              <HeroSection products={products} />

              {/* Today's Deals */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-base font-bold text-gray-900">Today&apos;s Deals</h2>
                  <Link
                    href="/products"
                    className="flex items-center gap-0.5 text-sm text-blue-600 hover:underline font-medium"
                  >
                    View All <ChevronRight className="size-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {/* First card: "Continue Shopping" featured variant */}
                  <DealCard tv={products[3]} index={0} featured />
                  {products.slice(4, 7).map((tv, i) => (
                    <DealCard key={tv.id} tv={tv} index={i + 1} />
                  ))}
                </div>
              </div>

              {/* Related Items — horizontal scroll */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-base font-bold text-gray-900">Your Related Items...</h2>
                  <Link
                    href="/products"
                    className="flex items-center gap-0.5 text-sm text-blue-600 hover:underline font-medium"
                  >
                    View All <ChevronRight className="size-4" />
                  </Link>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                  {products.slice(7, 13).map((tv) => (
                    <RelatedCard key={tv.id} tv={tv} />
                  ))}
                </div>
              </div>
            </div>

            {/* ─── RIGHT SIDEBAR ─── */}
            <aside className="space-y-6">
              {/* Televisions sidebar */}
              <SidebarSection title="Televisions" products={products.slice(0, 4)} />

              {/* Shop by Brands */}
              <BrandsGrid />

              {/* Accessories sidebar (uses TVs as stand-ins) */}
              <SidebarSection title="Accessories" products={products.slice(13, 17)} />

              {/* Promo cards */}
              <PromoCards />
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
