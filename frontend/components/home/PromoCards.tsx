import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Headphones, Tv } from "lucide-react";

export default function PromoCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">

      {/* Dark promo */}
      <div className="relative overflow-hidden rounded-2xl bg-gray-950 p-5 flex flex-col gap-2 min-h-[160px] group">
        <Headphones className="absolute right-3 bottom-3 size-20 text-gray-700 opacity-40 group-hover:opacity-60 transition-opacity" />
        <span className="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest">Bundle</span>
        <h4 className="font-bold text-sm text-white leading-tight">
          Premium<br />Soundbars
        </h4>
        <p className="text-xs text-gray-400">From $99 only</p>
        <Button
          asChild
          className="bg-emerald-500 hover:bg-emerald-400 text-white rounded-full text-[10px] font-bold px-3 h-7 w-fit mt-auto gap-1 transition-all hover:scale-105 active:scale-95"
        >
          <Link href="/products">Shop <ArrowRight className="size-3" /></Link>
        </Button>
      </div>

      {/* Light promo */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 p-5 flex flex-col gap-2 min-h-[160px] group">
        <Tv className="absolute right-3 bottom-3 size-20 text-blue-300 opacity-30 group-hover:opacity-50 transition-opacity" />
        <span className="text-[9px] font-extrabold text-blue-200 uppercase tracking-widest">Special</span>
        <h4 className="font-bold text-sm text-white leading-tight">
          TV + Soundbar<br />Bundles
        </h4>
        <p className="text-xs text-blue-100">From $499/mo</p>
        <Button
          asChild
          className="bg-white hover:bg-gray-50 text-blue-700 rounded-full text-[10px] font-bold px-3 h-7 w-fit mt-auto gap-1 transition-all hover:scale-105 active:scale-95"
        >
          <Link href="/products">Explore <ArrowRight className="size-3" /></Link>
        </Button>
      </div>

    </div>
  );
}
