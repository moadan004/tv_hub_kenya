"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ShoppingCart } from "lucide-react";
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
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-base font-bold text-gray-900">{title}</h3>
        <Link
          href="/products"
          className="flex items-center gap-0.5 text-[11px] text-blue-600 hover:underline font-medium"
        >
          View All <ChevronRight className="size-3" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {products.slice(0, 4).map((tv) => (
          <div key={tv.id} className="flex flex-col gap-1.5 group">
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
              className="flex items-center gap-1 text-[10px] text-gray-400 hover:text-emerald-600 transition-colors"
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
