"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Heart, Star } from "lucide-react";
import { TV } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/app/providers";
import { TV_IMAGES, getImage } from "./tvImages";

const DISCOUNTS = [15, 20, 10, 25];

export default function DealCard({
  tv,
  index,
  featured = false,
}: {
  tv: TV;
  index: number;
  featured?: boolean;
}) {
  const { add } = useCart();
  const mainImage = getImage(tv.id);
  const thumbImages = [1, 2, 3].map(
    (offset) => TV_IMAGES[(tv.id + offset - 1) % TV_IMAGES.length]
  );
  const discount = DISCOUNTS[index % DISCOUNTS.length];
  const salePrice = +(tv.price * (1 - discount / 100)).toFixed(2);

  return (
    <div className="group bg-white border border-gray-100 rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      {/* Image area */}
      <div className="relative bg-gray-50 aspect-square overflow-hidden">
        {/* Top badges */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
          {featured ? (
            <span className="text-[9px] font-extrabold uppercase tracking-wider text-white bg-indigo-500 px-2 py-0.5 rounded-full">
              Featured
            </span>
          ) : (
            <span className="text-[9px] font-extrabold uppercase tracking-wider text-white bg-red-500 px-2 py-0.5 rounded-full">
              -{discount}%
            </span>
          )}
          {tv.stock <= 5 && tv.stock > 0 && (
            <span className="text-[9px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
              Only {tv.stock} left
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          className="absolute top-2.5 right-2.5 z-10 p-1.5 bg-white rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-200 hover:text-red-500 hover:scale-110"
          aria-label="Wishlist"
        >
          <Heart className="size-3 text-gray-400" />
        </button>

        {/* Product image */}
        <Link href={`/products/${tv.id}`}>
          <Image
            src={mainImage}
            alt={tv.name}
            fill
            className="object-contain p-4 transition-transform duration-500 group-hover:scale-110"
            sizes="200px"
          />
        </Link>
      </div>

      {/* Card body */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        {/* Brand */}
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{tv.brand}</p>

        {/* Name */}
        <Link href={`/products/${tv.id}`}>
          <p className="text-xs font-semibold text-gray-800 line-clamp-2 leading-snug hover:text-blue-600 transition-colors">
            {tv.name}
          </p>
        </Link>

        {/* Stars */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} className={`size-2.5 ${s <= 4 ? "fill-amber-400 text-amber-400" : "text-gray-300"}`} />
          ))}
          <span className="text-[10px] text-gray-400 ml-0.5">(42)</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1.5 mt-auto">
          <span className="text-sm font-extrabold text-gray-900">{formatPrice(salePrice)}</span>
          {!featured && (
            <span className="text-[11px] text-gray-400 line-through">{formatPrice(tv.price)}</span>
          )}
        </div>

        {/* Thumbnails */}
        <div className="flex gap-1">
          {thumbImages.map((src, i) => (
            <div
              key={i}
              className="relative size-8 rounded-lg overflow-hidden bg-gray-100 border border-gray-200 flex-shrink-0 cursor-pointer hover:border-blue-400 transition-colors"
            >
              <Image src={src} alt="" fill className="object-cover" sizes="32px" />
            </div>
          ))}
        </div>

        {/* Add to cart */}
        <button
          onClick={() => add({ tv_id: tv.id, name: tv.name, brand: tv.brand, price: tv.price })}
          disabled={tv.stock === 0}
          className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
        >
          <ShoppingCart className="size-3.5" />
          {tv.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
