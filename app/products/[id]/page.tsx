"use client";

import { use, useEffect, useState } from "react";
import { productsAPI, TV } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/app/providers";
import Link from "next/link";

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

    useEffect(() => {
        productsAPI
            .get(parseInt(id))
            .then(setProduct)
            .catch(() => setError("Product not found"))
            .finally(() => setLoading(false));
    }, [id]);

    const handleAddToCart = () => {
        if (!product) return;
        add({
            tv_id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
        });
        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 2000);
    };

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-12 text-center">
                <p className="text-lg text-gray-600">Loading...</p>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
                    {error || "Product not found"}
                </div>
                <Link href="/products" className="text-blue-600 hover:underline">
                    ← Back to Products
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <Link href="/products" className="text-blue-600 hover:underline mb-8 inline-block">
                ← Back to Products
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Product image placeholder */}
                <div className="bg-slate-100 rounded-xl flex items-center justify-center h-96">
                    <span className="text-8xl">📺</span>
                </div>

                {/* Details */}
                <div>
                    <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-1">
                        {product.brand}
                    </p>
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">{product.name}</h1>
                    <p className="text-lg text-slate-500 mb-6">{product.model}</p>

                    <div className="bg-slate-50 p-6 rounded-xl mb-6">
                        <p className="text-4xl font-bold text-blue-600">
                            {formatPrice(product.price)}
                        </p>
                        <p className="mt-2">
                            {product.stock > 0 ? (
                                <span className="text-green-600 font-semibold">
                                    ✓ {product.stock} in stock
                                </span>
                            ) : (
                                <span className="text-red-600 font-semibold">Out of stock</span>
                            )}
                        </p>
                    </div>

                    {/* Specs */}
                    <div className="mb-6">
                        <h2 className="text-xl font-semibold mb-3 text-slate-800">Specifications</h2>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-white border border-slate-200 rounded-lg p-3">
                                <p className="text-xs text-slate-500 uppercase tracking-wide">Screen Size</p>
                                <p className="font-semibold text-slate-800">{product.screen_size}</p>
                            </div>
                            <div className="bg-white border border-slate-200 rounded-lg p-3">
                                <p className="text-xs text-slate-500 uppercase tracking-wide">Resolution</p>
                                <p className="font-semibold text-slate-800">{product.resolution}</p>
                            </div>
                            {product.refresh_rate && (
                                <div className="bg-white border border-slate-200 rounded-lg p-3">
                                    <p className="text-xs text-slate-500 uppercase tracking-wide">Refresh Rate</p>
                                    <p className="font-semibold text-slate-800">{product.refresh_rate}Hz</p>
                                </div>
                            )}
                            <div className="bg-white border border-slate-200 rounded-lg p-3">
                                <p className="text-xs text-slate-500 uppercase tracking-wide">Brand</p>
                                <p className="font-semibold text-slate-800">{product.brand}</p>
                            </div>
                        </div>
                    </div>

                    {product.description && (
                        <div className="mb-6">
                            <h2 className="text-xl font-semibold mb-2 text-slate-800">Description</h2>
                            <p className="text-slate-600">{product.description}</p>
                        </div>
                    )}

                    {/* Add to cart */}
                    <div className="flex gap-3">
                        <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="px-4 py-2.5 hover:bg-slate-100 text-lg font-semibold"
                                disabled={product.stock === 0}
                            >
                                −
                            </button>
                            <span className="w-12 text-center font-semibold">{quantity}</span>
                            <button
                                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                className="px-4 py-2.5 hover:bg-slate-100 text-lg font-semibold"
                                disabled={product.stock === 0}
                            >
                                +
                            </button>
                        </div>
                        <button
                            onClick={handleAddToCart}
                            disabled={product.stock === 0}
                            className={`flex-1 py-2.5 rounded-lg font-semibold transition text-sm ${
                                product.stock === 0
                                    ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                                    : addedToCart
                                    ? "bg-green-600 text-white"
                                    : "bg-blue-600 text-white hover:bg-blue-700"
                            }`}
                        >
                            {addedToCart ? "✓ Added to Cart" : "Add to Cart"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}