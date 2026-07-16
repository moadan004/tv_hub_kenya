"use client";

import Image from "next/image";
import Link from "next/link";
import { Monitor, Sparkles, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TV } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/app/providers";

const TV_IMAGES = [
  "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800",
  "https://images.unsplash.com/photo-1577979749830-f1d742b96791?w=800",
  "https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=800",
  "https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=800",
  "https://images.unsplash.com/photo-1461151304267-38535e780c79?w=800",
  "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800",
];

export function getTVImage(id: number): string {
  return TV_IMAGES[(id - 1) % TV_IMAGES.length];
}

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0)
    return (
      <Badge variant="destructive" className="text-xs border-0 shadow-sm">
        Out of Stock
      </Badge>
    );
  if (stock <= 5)
    return (
      <Badge className="text-xs border-0 shadow-sm bg-amber-100 text-amber-700">
        {stock} left
      </Badge>
    );
  return (
    <Badge className="text-xs border-0 shadow-sm bg-emerald-100 text-emerald-700">
      In Stock
    </Badge>
  );
}

export default function ProductCard({ tv }: { tv: TV }) {
  const { add } = useCart();
  const image = getTVImage(tv.id);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    add({ tv_id: tv.id, name: tv.name, brand: tv.brand, price: tv.price });
  }

  return (
    <Link href={`/products/${tv.id}`} className="block group">
      <Card className="overflow-hidden transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg h-full flex flex-col p-0 gap-0 bg-white">
        <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
          <Image
            src={image}
            alt={tv.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute top-2 left-2">
            <Badge className="bg-blue-600 text-white border-0 text-xs shadow-sm">
              {tv.brand}
            </Badge>
          </div>
          <div className="absolute top-2 right-2">
            <StockBadge stock={tv.stock} />
          </div>
        </div>
        <CardContent className="p-4 flex flex-col gap-2 flex-1">
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
            {tv.brand}
          </p>
          <h3 className="font-semibold text-gray-900 line-clamp-2 leading-snug text-sm">
            {tv.name}
          </h3>
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Monitor className="size-3" /> {tv.screen_size}
            </span>
            <span className="flex items-center gap-1">
              <Sparkles className="size-3" /> {tv.resolution}
            </span>
          </div>
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                className={`size-3 text-amber-400 ${i <= 4 ? "fill-current" : ""}`}
              />
            ))}
            <span className="text-xs text-gray-500 ml-1">(42)</span>
          </div>
          <div className="mt-auto pt-2 flex flex-col gap-2">
            <p className="text-2xl font-bold text-gray-900">{formatPrice(tv.price)}</p>
            <Button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              onClick={handleAdd}
              disabled={tv.stock === 0}
            >
              {tv.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
