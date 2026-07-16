"use client";

import { use, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { productsAPI, TV } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/app/providers";
import { getTVImage } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ChevronRight,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  Monitor,
  Sparkles,
  Zap,
  Package,
} from "lucide-react";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { add } = useCart();

  const [product, setProduct] = useState<TV | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "specs" | "reviews">(
    "description"
  );
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    productsAPI
      .get(parseInt(id))
      .then(setProduct)
      .catch(() => setError("Product not found"))
      .finally(() => setLoading(false));
  }, [id]);

  function handleAddToCart() {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      add({ tv_id: product.id, name: product.name, brand: product.brand, price: product.price });
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-10">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="flex flex-col gap-3">
            <Skeleton className="aspect-[4/3] w-full rounded-xl" />
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="aspect-[4/3] rounded-lg" />
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-8 w-28" />
            <Skeleton className="h-14 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
        <Card>
          <CardContent className="p-10 text-center">
            <p className="text-red-600 mb-4">{error || "Product not found"}</p>
            <Link href="/products">
              <Button variant="outline">← Back to Products</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const images = [0, 1, 2, 3].map((offset) =>
    getTVImage(((product.id - 1 + offset) % 6) + 1)
  );

  const stockInfo =
    product.stock === 0
      ? { label: "Out of Stock", cls: "bg-red-100 text-red-700" }
      : product.stock <= 5
      ? { label: `Only ${product.stock} left`, cls: "bg-amber-100 text-amber-700" }
      : { label: "In Stock", cls: "bg-emerald-100 text-emerald-700" };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-600 transition-colors">
          Home
        </Link>
        <ChevronRight className="size-3" />
        <Link href="/products" className="hover:text-blue-600 transition-colors">
          Products
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-gray-900 font-medium line-clamp-1">{product.name}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-10 mb-12">
        {/* Image gallery */}
        <div className="flex flex-col gap-3">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 shadow-sm">
            <Image
              src={images[activeImage]}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {images.slice(1).map((src, i) => (
              <div
                key={i}
                onClick={() => setActiveImage(i + 1)}
                className={`relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 cursor-pointer ring-2 transition-all ${
                  activeImage === i + 1
                    ? "ring-blue-600"
                    : "ring-gray-200 hover:ring-blue-300"
                }`}
              >
                <Image
                  src={src}
                  alt={`${product.name} view ${i + 2}`}
                  fill
                  className="object-cover"
                  sizes="200px"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product info */}
        <div className="flex flex-col gap-4">
          <div>
            <Badge className="bg-blue-600 text-white border-0 mb-3">
              {product.brand}
            </Badge>
            <h1 className="text-3xl font-bold text-gray-900 leading-tight">
              {product.name}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={`size-4 text-amber-400 ${i <= 4 ? "fill-current" : ""}`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">4.2 (128 reviews)</span>
          </div>

          <p className="text-4xl font-bold text-gray-900">
            {formatPrice(product.price)}
          </p>

          <span
            className={`inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full w-fit ${stockInfo.cls}`}
          >
            <Package className="size-4" /> {stockInfo.label}
          </span>

          {product.description && (
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          )}

          {/* Quick specs */}
          <Card className="bg-gray-50">
            <CardContent className="p-4 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Monitor className="size-4 text-blue-600 shrink-0" />
                <div>
                  <p className="text-gray-500 text-xs">Screen Size</p>
                  <p className="font-semibold">{product.screen_size}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="size-4 text-blue-600 shrink-0" />
                <div>
                  <p className="text-gray-500 text-xs">Resolution</p>
                  <p className="font-semibold">{product.resolution}</p>
                </div>
              </div>
              {product.refresh_rate && (
                <div className="flex items-center gap-2 text-sm">
                  <Zap className="size-4 text-blue-600 shrink-0" />
                  <div>
                    <p className="text-gray-500 text-xs">Refresh Rate</p>
                    <p className="font-semibold">{product.refresh_rate}Hz</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quantity + Add to cart */}
          <div className="flex items-center gap-3 pt-2">
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-2.5 hover:bg-gray-100 transition-colors"
              >
                <Minus className="size-4" />
              </button>
              <span className="px-4 py-2 font-semibold min-w-[3rem] text-center text-sm">
                {quantity}
              </span>
              <button
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock || 10, q + 1))
                }
                className="px-3 py-2.5 hover:bg-gray-100 transition-colors"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <Button
              className={`flex-1 h-11 text-base gap-2 transition-colors ${
                addedToCart
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : "bg-blue-600 hover:bg-blue-700"
              } text-white`}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <ShoppingCart className="size-5" />
              {addedToCart ? "Added to Cart!" : "Add to Cart"}
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex gap-8">
          {(["description", "specs", "reviews"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium capitalize border-b-2 transition-colors -mb-px ${
                activeTab === tab
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm ring-1 ring-gray-100">
        {activeTab === "description" && (
          <p className="text-gray-700 leading-relaxed">
            {product.description ||
              `Experience stunning visuals with the ${product.name}. This ${product.screen_size} ${product.resolution} TV delivers exceptional picture quality with vibrant colors and crisp detail. Built for the ultimate viewing experience — whether movies, sports, or gaming.`}
          </p>
        )}
        {activeTab === "specs" && (
          <div className="grid sm:grid-cols-2 gap-0 divide-y divide-gray-100">
            {[
              ["Brand", product.brand],
              ["Model", product.model],
              ["Screen Size", product.screen_size],
              ["Resolution", product.resolution],
              ...(product.refresh_rate
                ? [["Refresh Rate", `${product.refresh_rate}Hz`]]
                : []),
              ["Stock", `${product.stock} units`],
            ].map(([key, val]) => (
              <div
                key={key}
                className="flex justify-between py-3 text-sm first:pt-0 last:pb-0"
              >
                <span className="text-gray-500">{key}</span>
                <span className="font-medium text-gray-900">{val}</span>
              </div>
            ))}
          </div>
        )}
        {activeTab === "reviews" && (
          <div className="text-center py-8">
            <div className="flex justify-center items-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={`size-8 text-amber-400 ${i <= 4 ? "fill-current" : ""}`}
                />
              ))}
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-1">4.2</p>
            <p className="text-gray-500">Based on 128 reviews</p>
          </div>
        )}
      </div>
    </div>
  );
}
