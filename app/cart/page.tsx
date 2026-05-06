"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

export default function CartPage() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [userEmail, setUserEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const cartData = JSON.parse(localStorage.getItem("cart") || "[]");
        setCart(cartData);
    }, []);

    const removeItem = (id: number) => {
        const updated = cart.filter((item) => item.id !== id);
        setCart(updated);
        localStorage.setItem("cart", JSON.stringify(updated));
    };

    const updateQuantity = (id: number, quantity: number) => {
        const updated = cart.map((item) =>
            item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
        );
        setCart(updated);
        localStorage.setItem("cart", JSON.stringify(updated));
    };

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleCheckout = async () => {
        if (!userEmail) {
            setError("Please enter your email");
            return;
        }

        if (cart.length === 0) {
            setError("Cart is empty");
            return;
        }

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            // This is a demo - in a real app you would create user and order via API
            const orderData = {
                user_email: userEmail,
                items: cart.map((item) => ({
                    tv_id: item.id,
                    quantity: item.quantity,
                })),
                total: total,
            };

            // Store in localStorage for demo
            const orders = JSON.parse(localStorage.getItem("orders") || "[]");
            orders.push({
                id: Date.now(),
                ...orderData,
                date: new Date().toISOString(),
                status: "pending",
            });
            localStorage.setItem("orders", JSON.stringify(orders));

            setSuccess("Order placed successfully!");
            setCart([]);
            localStorage.removeItem("cart");
            setTimeout(() => {
                window.location.href = "/orders";
            }, 2000);
        } catch (err) {
            setError("Failed to place order");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

            {error && (
                <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg">
                    {success}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2">
                    {cart.length > 0 ? (
                        <div className="space-y-4">
                            {cart.map((item) => (
                                <div key={item.id} className="bg-white p-6 rounded-lg shadow">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-lg font-semibold">{item.name}</h3>
                                            <p className="text-gray-600">{formatPrice(item.price)}</p>
                                        </div>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="text-red-600 hover:text-red-700 font-semibold"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <label className="text-gray-600">Quantity:</label>
                                        <input
                                            type="number"
                                            min="1"
                                            value={item.quantity}
                                            onChange={(e) =>
                                                updateQuantity(item.id, parseInt(e.target.value))
                                            }
                                            className="w-16 px-2 py-1 border border-gray-300 rounded"
                                        />
                                        <span className="text-lg font-semibold">
                                            {formatPrice(item.price * item.quantity)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white p-12 rounded-lg text-center">
                            <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
                            <Link
                                href="/products"
                                className="text-blue-600 hover:underline font-semibold"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    )}
                </div>

                {/* Checkout Summary */}
                <div>
                    <div className="bg-white p-6 rounded-lg shadow sticky top-24">
                        <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

                        <div className="border-t border-b py-4 mb-4">
                            <div className="flex justify-between mb-2">
                                <span>Subtotal</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span>Shipping</span>
                                <span className="text-green-600 font-semibold">Free</span>
                            </div>
                            <div className="flex justify-between text-xl font-bold">
                                <span>Total</span>
                                <span className="text-blue-600">{formatPrice(total)}</span>
                            </div>
                        </div>

                        {cart.length > 0 && (
                            <>
                                <div className="mb-4">
                                    <label className="block text-gray-600 mb-2">Email</label>
                                    <input
                                        type="email"
                                        value={userEmail}
                                        onChange={(e) => setUserEmail(e.target.value)}
                                        placeholder="your@email.com"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <button
                                    onClick={handleCheckout}
                                    disabled={loading}
                                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400"
                                >
                                    {loading ? "Processing..." : "Checkout"}
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
