"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Star } from "lucide-react";
import { TV } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/app/providers";
import { getImage } from "./tvImages";

export default function RelatedCard({ tv }: { tv: TV }) {
  const { add } = useCart();

  return (
    <div className="group flex-shrink-0 w-[150px] bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Image */}
      <Link href={`/products/${tv.id}`}>
        <div className="relative aspect-square bg-gray-50 overflow-hidden">
          <Image
            src={getImage(tv.id)}
            alt={tv.name}
            fill
            className="object-contain p-3 group-hover:scale-110 transition-transform duration-400"
            sizes="150px"
          />
        </div>
      </Link>

      {/* Body */}
      <div className="p-3 flex flex-col gap-1.5 flex-1">
        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{tv.brand}</p>

        <Link href={`/products/${tv.id}`}>
          <p className="text-[11px] font-semibold text-gray-800 line-clamp-2 leading-tight hover:text-blue-600 transition-colors">
            {tv.name}
          </p>
        </Link>

        <div className="flex gap-0.5 mt-0.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} className={`size-2 ${s <= 4 ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} />
          ))}
        </div>

        <p className="text-xs font-extrabold text-gray-900 mt-auto">{formatPrice(tv.price)}</p>

        <button
          onClick={() => add({ tv_id: tv.id, name: tv.name, brand: tv.brand, price: tv.price })}
          className="flex items-center gap-1 text-[10px] font-semibold text-gray-400 hover:text-blue-600 transition-colors"
        >
          <ShoppingCart className="size-3" />
          Add to cart
        </button>
      </div>
    </div>
  );
}
