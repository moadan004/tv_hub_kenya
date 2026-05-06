"use client";

import { useEffect, useState } from "react";
import { productsAPI, TV } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

interface ProductDetailPageProps {
    params: {
        id: string;
    };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
    const [product, setProduct] = useState<TV | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [addedToCart, setAddedToCart] = useState(false);

    useEffect(() => {
        loadProduct();
    }, [params.id]);

    const loadProduct = async () => {
        try {
            const data = await productsAPI.get(parseInt(params.id));
            setProduct(data);
        } catch (err) {
            setError("Product not found");
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = () => {
        // Store in localStorage for demo
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        const existingItem = cart.find((item: any) => item.id === product?.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ ...product, quantity });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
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
                {/* Product Image */}
                <div className="bg-gray-200 rounded-lg flex items-center justify-center h-96">
                    <div className="text-8xl">📺</div>
                </div>

                {/* Product Details */}
                <div>
                    <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
                    <p className="text-xl text-gray-600 mb-6">
                        {product.brand} {product.model}
                    </p>

                    <div className="bg-gray-50 p-6 rounded-lg mb-6">
                        <p className="text-4xl font-bold text-blue-600">
                            {formatPrice(product.price)}
                        </p>
                        <p className="text-gray-600 mt-2">
                            {product.stock > 0 ? (
                                <span className="text-green-600 font-semibold">
                                    ✓ {product.stock} in stock
                                </span>
                            ) : (
                                <span className="text-red-600 font-semibold">Out of stock</span>
                            )}
                        </p>
                    </div>

                    {/* Specifications */}
                    <div className="mb-6">
                        <h2 className="text-2xl font-semibold mb-4">Specifications</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-gray-600">Screen Size</p>
                                <p className="font-semibold">{product.screen_size}</p>
                            </div>
                            <div>
                                <p className="text-gray-600">Resolution</p>
                                <p className="font-semibold">{product.resolution}</p>
                            </div>
                            {product.refresh_rate && (
                                <div>
                                    <p className="text-gray-600">Refresh Rate</p>
                                    <p className="font-semibold">{product.refresh_rate}Hz</p>
                                </div>
                            )}
                            <div>
                                <p className="text-gray-600">Brand</p>
                                <p className="font-semibold">{product.brand}</p>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    {product.description && (
                        <div className="mb-6">
                            <h2 className="text-2xl font-semibold mb-2">Description</h2>
                            <p className="text-gray-700">{product.description}</p>
                        </div>
                    )}

                    {/* Add to Cart */}
                    <div className="flex gap-4">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="px-4 py-2 hover:bg-gray-100"
                                disabled={product.stock === 0}
                            >
                                −
                            </button>
                            <input
                                type="number"
                                value={quantity}
                                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                className="w-16 text-center border-none outline-none"
                                disabled={product.stock === 0}
                            />
                            <button
                                onClick={() =>
                                    setQuantity(Math.min(product.stock, quantity + 1))
                                }
                                className="px-4 py-2 hover:bg-gray-100"
                                disabled={product.stock === 0}
                            >
                                +
                            </button>
                        </div>
                        <button
                            onClick={handleAddToCart}
                            disabled={product.stock === 0}
                            className={`flex-1 py-3 rounded-lg font-semibold transition ${product.stock === 0
                                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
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
