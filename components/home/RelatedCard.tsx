"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { TV } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/app/providers";
import { getImage } from "./tvImages";

export default function RelatedCard({ tv }: { tv: TV }) {
  const { add } = useCart();

  return (
    <div className="flex-shrink-0 w-[140px] flex flex-col gap-2 group">
      <Link href={`/products/${tv.id}`}>
        <div className="relative aspect-square bg-gray-50 rounded-xl overflow-hidden">
          <Image
            src={getImage(tv.id)}
            alt={tv.name}
            fill
            className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
            sizes="140px"
          />
        </div>
      </Link>
      <Link href={`/products/${tv.id}`}>
        <p className="text-[11px] text-gray-700 line-clamp-2 leading-tight hover:text-blue-600 transition-colors">
          {tv.name}
        </p>
      </Link>
      <p className="text-xs font-bold text-gray-900">{formatPrice(tv.price)}</p>
      <button
        onClick={() =>
          add({ tv_id: tv.id, name: tv.name, brand: tv.brand, price: tv.price })
        }
        className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-emerald-600 transition-colors"
      >
        <ShoppingCart className="size-3" />
        Add to cart
      </button>
    </div>
  );
}
