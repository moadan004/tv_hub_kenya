"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ShoppingCart, Star } from "lucide-react";
import { TV } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/app/providers";
import { getImage } from "./tvImages";

export default function SidebarSection({
  title,
  products,
}: {
  title: string;
  products: TV[];
}) {
  const { add } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="flex justify-between items-center px-5 pt-5 pb-4 border-b border-gray-100">
        <h3 className="text-sm font-bold text-gray-900">{title}</h3>
        <Link
          href="/products"
          className="flex items-center gap-0.5 text-[11px] font-semibold text-blue-600 hover:text-blue-700 transition-colors"
        >
          View All <ChevronRight className="size-3" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-px bg-gray-100">
        {products.slice(0, 4).map((tv) => (
          <div
            key={tv.id}
            className="group bg-white flex flex-col gap-2 p-3.5 hover:bg-blue-50/40 transition-colors duration-200"
          >
            {/* Image */}
            <Link href={`/products/${tv.id}`}>
              <div className="relative aspect-square bg-gray-50 rounded-xl overflow-hidden">
                <Image
                  src={getImage(tv.id)}
                  alt={tv.name}
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  sizes="120px"
                />
              </div>
            </Link>

            {/* Name */}
            <Link href={`/products/${tv.id}`}>
              <p className="text-[11px] text-gray-700 line-clamp-2 leading-tight font-medium hover:text-blue-600 transition-colors">
                {tv.name}
              </p>
            </Link>

            {/* Stars */}
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className={`size-2 ${s <= 4 ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} />
              ))}
            </div>

            {/* Price */}
            <p className="text-xs font-extrabold text-gray-900">{formatPrice(tv.price)}</p>

            {/* Add to cart */}
            <button
              onClick={() => add({ tv_id: tv.id, name: tv.name, brand: tv.brand, price: tv.price })}
              className="flex items-center gap-1 text-[10px] font-semibold text-gray-400 hover:text-blue-600 transition-colors mt-auto"
            >
              <ShoppingCart className="size-3" />
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
