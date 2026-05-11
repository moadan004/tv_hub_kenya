"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Heart } from "lucide-react";
import { TV } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/app/providers";
import { Badge } from "@/components/ui/badge";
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
  const original = tv.price / (1 - discount / 100);

  return (
    <div className="bg-gray-50 rounded-xl p-3 flex flex-col gap-3 h-full hover:shadow-md transition-shadow duration-200">
      {/* Main image */}
      <div className="relative aspect-square bg-white rounded-xl overflow-hidden flex-shrink-0">
        {featured ? (
          <Badge className="absolute top-2 left-2 bg-indigo-500 text-white text-[10px] border-0 z-10 px-1.5">
            FEATURED
          </Badge>
        ) : (
          <Badge className="absolute top-2 left-2 bg-red-500 text-white text-[10px] border-0 z-10 px-1.5">
            -{discount}%
          </Badge>
        )}
        <button
          className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-sm z-10 hover:text-red-400 transition-colors"
          aria-label="Save"
        >
          <Heart className="size-3 text-gray-400" />
        </button>
        <Link href={`/products/${tv.id}`}>
          <Image
            src={mainImage}
            alt={tv.name}
            fill
            className="object-contain p-4 hover:scale-105 transition-transform duration-300"
            sizes="200px"
          />
        </Link>
      </div>

      {/* Name + price */}
      <div className="flex flex-col gap-1">
        <Link href={`/products/${tv.id}`}>
          <p className="text-xs font-medium text-gray-900 line-clamp-2 leading-snug hover:text-blue-600 transition-colors">
            {tv.name}
          </p>
        </Link>
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="text-sm font-bold text-gray-900">{formatPrice(tv.price)}</span>
          {!featured && (
            <span className="text-[11px] text-gray-400 line-through">
              {formatPrice(original)}
            </span>
          )}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-1.5">
        {thumbImages.map((src, i) => (
          <div
            key={i}
            className="relative size-10 rounded-lg overflow-hidden bg-white border border-gray-200 flex-shrink-0 cursor-pointer hover:border-blue-400 transition-colors"
          >
            <Image src={src} alt="" fill className="object-cover" sizes="40px" />
          </div>
        ))}
      </div>

      {/* Add to cart */}
      <button
        onClick={() =>
          add({ tv_id: tv.id, name: tv.name, brand: tv.brand, price: tv.price })
        }
        className="flex items-center justify-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-emerald-600 transition-colors pt-1 border-t border-gray-200"
      >
        <ShoppingCart className="size-3.5" />
        Add to Cart
      </button>
    </div>
  );
}
