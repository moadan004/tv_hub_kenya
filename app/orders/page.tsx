"use client";

import { useEffect, useState } from "react";
import { ordersAPI, Order } from "@/lib/api";
import { formatPrice, formatDate } from "@/lib/utils";
import { useAuth } from "@/app/providers";
import Link from "next/link";

const STATUS_COLORS: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-blue-100 text-blue-800",
    shipped: "bg-purple-100 text-purple-800",
    delivered: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
};

export default function OrdersPage() {
    const { user } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [filter, setFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!user) {
            setLoading(false);
            return;
        }
        ordersAPI
            .getMyOrders()
            .then(setOrders)
            .catch(() => setError("Failed to load orders"))
            .finally(() => setLoading(false));
    }, [user]);

    if (!user) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-24 text-center">
                <p className="text-5xl mb-6">📦</p>
                <h1 className="text-2xl font-bold text-slate-800 mb-2">Sign in to view your orders</h1>
                <p className="text-slate-500 mb-8">Your order history will appear here after you sign in.</p>
                <Link
                    href="/login"
                    className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                >
                    Sign In
                </Link>
            </div>
        );
    }

    const filteredOrders =
        filter === "all" ? orders : orders.filter((o) => o.status === filter);

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8 text-slate-800">My Orders</h1>

            {/* Status filter */}
            <div className="mb-8 flex gap-2 flex-wrap">
                {["all", "pending", "confirmed", "shipped", "delivered", "cancelled"].map((s) => (
                    <button
                        key={s}
                        onClick={() => setFilter(s)}
                        className={`px-4 py-2 rounded-lg capitalize transition text-sm font-medium ${
                            filter === s
                                ? "bg-blue-600 text-white"
                                : "bg-white border border-slate-300 hover:bg-slate-50 text-slate-700"
                        }`}
                    >
                        {s}
                    </button>
                ))}
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">{error}</div>
            )}

            {loading ? (
                <div className="text-center py-12 text-slate-500">Loading orders...</div>
            ) : filteredOrders.length > 0 ? (
                <div className="space-y-4">
                    {filteredOrders.map((order) => (
                        <div key={order.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                            <div className="flex justify-between items-start mb-4 flex-wrap gap-3">
                                <div>
                                    <h2 className="text-lg font-bold text-slate-800">
                                        Order #{order.id}
                                    </h2>
                                    <p className="text-sm text-slate-500">
                                        {formatDate(order.order_date)}
                                    </p>
                                    {order.delivery_address && (
                                        <p className="text-sm text-slate-500 mt-1">
                                            📍 {order.delivery_address}
                                        </p>
                                    )}
                                </div>
                                <span
                                    className={`px-3 py-1.5 rounded-lg text-sm font-semibold capitalize ${
                                        STATUS_COLORS[order.status] || "bg-slate-100 text-slate-700"
                                    }`}
                                >
                                    {order.status}
                                </span>
                            </div>

                            <div className="border-t border-slate-100 pt-4 flex justify-between items-center flex-wrap gap-2">
                                <p className="text-sm text-slate-500">
                                    {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                                </p>
                                <p className="text-xl font-bold text-blue-600">
                                    {formatPrice(order.total_amount)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-white p-12 rounded-xl text-center border border-slate-100">
                    <p className="text-5xl mb-4">🛒</p>
                    <p className="text-xl text-slate-600 mb-4">
                        No {filter === "all" ? "orders" : `${filter} orders`} yet
                    </p>
                    <Link href="/products" className="text-blue-600 hover:underline font-semibold">
                        Start Shopping
                    </Link>
                </div>
            )}
        </div>
    );
}