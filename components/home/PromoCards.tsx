import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PromoCards() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Dark promo */}
      <div className="bg-gray-900 rounded-2xl p-5 text-white flex flex-col gap-3 min-h-[140px]">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
          Featured
        </p>
        <h4 className="font-bold text-sm leading-tight">
          Premium Soundbars
        </h4>
        <p className="text-gray-400 text-xs">Just $99</p>
        <Button asChild className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full text-xs px-4 h-7 w-fit mt-auto">
          <Link href="/products">Shop Now</Link>
        </Button>
      </div>
      {/* Light promo */}
      <div className="bg-gradient-to-br from-blue-50 via-cyan-50 to-cyan-100 rounded-2xl p-5 flex flex-col gap-3 min-h-[140px]">
        <p className="text-[10px] font-semibold text-blue-600 uppercase tracking-widest">
          Bundle Deals
        </p>
        <h4 className="font-bold text-sm text-gray-900 leading-tight">
          TV + Soundbar Bundles
        </h4>
        <p className="text-gray-500 text-xs">From $499/Month</p>
        <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white rounded-full text-xs px-4 h-7 w-fit mt-auto">
          <Link href="/products">Learn More</Link>
        </Button>
      </div>
    </div>
  );
}
