import Link from "next/link";
import { ChevronRight, Flame, Tag } from "lucide-react";
import { TV } from "@/lib/api";
import { fillProducts } from "@/components/home/tvImages";
import CategoryStrip from "@/components/home/CategoryStrip";
import SearchBar from "@/components/home/SearchBar";
import HeroSection from "@/components/home/HeroSection";
import DealCard from "@/components/home/DealCard";
import RelatedCard from "@/components/home/RelatedCard";
import SidebarSection from "@/components/home/SidebarSection";
import BrandsGrid from "@/components/home/BrandsGrid";
import PromoCards from "@/components/home/PromoCards";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function getProducts(): Promise<TV[]> {
  try {
    const res = await fetch(`${API_URL}/api/products?skip=0&limit=20`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

function SectionHeader({
  title,
  icon: Icon,
  href = "/products",
}: {
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  href?: string;
}) {
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="flex items-center gap-2 text-base font-bold text-gray-900">
        {Icon && <Icon className="size-4 text-blue-600" />}
        {title}
      </h2>
      <Link
        href={href}
        className="flex items-center gap-0.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors"
      >
        View All <ChevronRight className="size-3.5" />
      </Link>
    </div>
  );
}

export default async function HomePage() {
  const raw = await getProducts();
  const products = fillProducts(raw, 20);
  const isEmpty = products.length === 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-5 flex flex-col gap-4">

        {/* Search */}
        <SearchBar />

        {/* Categories */}
        <CategoryStrip />

        {isEmpty ? (
          <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-gray-200">
            <p className="text-gray-500 text-lg mb-2 font-semibold">Backend not connected</p>
            <p className="text-gray-400 text-sm">
              Start the backend:{" "}
              <code className="bg-gray-100 px-2 py-0.5 rounded text-xs font-mono">
                cd backend && uvicorn app.main:app
              </code>
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-5 items-start">

            {/* ─── LEFT COLUMN ─── */}
            <div className="flex flex-col gap-5 min-w-0">

              {/* Quick-action pills above hero */}
              <div className="flex items-center gap-2 flex-wrap">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold px-4 py-2 rounded-full shadow-sm transition-all duration-150"
                >
                  <Flame className="size-3.5" /> New Arrivals
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-gray-50 active:scale-95 text-gray-700 text-xs font-semibold px-4 py-2 rounded-full border border-gray-200 shadow-sm transition-all duration-150"
                >
                  <Tag className="size-3.5" /> All Deals
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 active:scale-95 text-amber-700 text-xs font-semibold px-4 py-2 rounded-full border border-amber-200 transition-all duration-150"
                >
                  🏆 Top Rated
                </Link>
              </div>

              {/* Hero carousel */}
              <HeroSection products={products} />

              {/* Today's Deals */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
                <SectionHeader title="Today's Deals" icon={Flame} />
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <DealCard tv={products[3]} index={0} featured />
                  {products.slice(4, 7).map((tv, i) => (
                    <DealCard key={tv.id} tv={tv} index={i + 1} />
                  ))}
                </div>
              </div>

              {/* Related Items */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
                <SectionHeader title="You Might Also Like" />
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {products.slice(7, 14).map((tv) => (
                    <RelatedCard key={tv.id} tv={tv} />
                  ))}
                </div>
              </div>
            </div>

            {/* ─── RIGHT SIDEBAR ─── */}
            <aside className="flex flex-col gap-5 min-w-0 overflow-hidden">
              <SidebarSection title="Televisions" products={products.slice(0, 4)} />
              <BrandsGrid />
              <SidebarSection title="Accessories" products={products.slice(13, 17)} />
              <PromoCards />
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
