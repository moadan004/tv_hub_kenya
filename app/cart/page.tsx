"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart, useAuth } from "@/app/providers";
import { ordersAPI } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { cartTotal } from "@/lib/cart";

export default function CartPage() {
    const router = useRouter();
    const { items, remove, setQty, clear } = useCart();
    const { user } = useAuth();

    const [deliveryAddress, setDeliveryAddress] = useState("");
    const [notes, setNotes] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const total = cartTotal(items);

    const handleCheckout = async () => {
        if (!user) {
            router.push("/login");
            return;
        }
        if (items.length === 0) return;

        setLoading(true);
        setError("");

        try {
            await ordersAPI.create({
                delivery_address: deliveryAddress || undefined,
                notes: notes || undefined,
                items: items.map((i) => ({ tv_id: i.tv_id, quantity: i.quantity })),
            });
            clear();
            router.push("/orders");
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Checkout failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8 text-slate-800">Shopping Cart</h1>

            {error && (
                <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">{error}</div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart items */}
                <div className="lg:col-span-2">
                    {items.length > 0 ? (
                        <div className="space-y-3">
                            {items.map((item) => (
                                <div
                                    key={item.tv_id}
                                    className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex gap-4"
                                >
                                    <div className="bg-slate-100 rounded-lg w-20 h-20 flex-shrink-0 flex items-center justify-center text-3xl">
                                        📺
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-slate-800 truncate">{item.name}</h3>
                                        <p className="text-sm text-slate-500">{item.brand}</p>
                                        <p className="text-blue-600 font-semibold mt-1">{formatPrice(item.price)}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <button
                                            onClick={() => remove(item.tv_id)}
                                            className="text-xs text-red-500 hover:text-red-700"
                                        >
                                            Remove
                                        </button>
                                        <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden">
                                            <button
                                                onClick={() => setQty(item.tv_id, item.quantity - 1)}
                                                className="px-2 py-1 hover:bg-slate-100 text-slate-600"
                                            >
                                                −
                                            </button>
                                            <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                                            <button
                                                onClick={() => setQty(item.tv_id, item.quantity + 1)}
                                                className="px-2 py-1 hover:bg-slate-100 text-slate-600"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <p className="text-sm font-bold text-slate-800">
                                            {formatPrice(item.price * item.quantity)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white p-12 rounded-xl text-center border border-slate-100">
                            <p className="text-5xl mb-4">🛒</p>
                            <p className="text-xl text-slate-600 mb-4">Your cart is empty</p>
                            <Link
                                href="/products"
                                className="text-blue-600 hover:underline font-semibold"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    )}
                </div>

                {/* Order summary */}
                <div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 sticky top-24">
                        <h2 className="text-xl font-bold mb-5 text-slate-800">Order Summary</h2>

                        <div className="border-t border-b border-slate-100 py-4 mb-4 space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-slate-600">Subtotal</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-600">Shipping</span>
                                <span className="text-green-600 font-semibold">Free</span>
                            </div>
                            <div className="flex justify-between text-base font-bold pt-2">
                                <span>Total</span>
                                <span className="text-blue-600">{formatPrice(total)}</span>
                            </div>
                        </div>

                        {items.length > 0 && (
                            <>
                                <div className="space-y-3 mb-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Delivery Address
                                        </label>
                                        <input
                                            type="text"
                                            value={deliveryAddress}
                                            onChange={(e) => setDeliveryAddress(e.target.value)}
                                            placeholder="123 Main St, City, State"
                                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Notes (optional)
                                        </label>
                                        <textarea
                                            value={notes}
                                            onChange={(e) => setNotes(e.target.value)}
                                            placeholder="Leave at door, etc."
                                            rows={2}
                                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                                        />
                                    </div>
                                </div>

                                {user ? (
                                    <button
                                        onClick={handleCheckout}
                                        disabled={loading}
                                        className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-slate-400"
                                    >
                                        {loading ? "Placing order..." : "Place Order"}
                                    </button>
                                ) : (
                                    <div className="text-center">
                                        <p className="text-sm text-slate-500 mb-3">
                                            Sign in to complete your purchase
                                        </p>
                                        <Link
                                            href="/login"
                                            className="block w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition text-center"
                                        >
                                            Sign In to Checkout
                                        </Link>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}