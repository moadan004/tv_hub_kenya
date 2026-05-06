"use client";

import { useEffect, useState } from "react";
import { formatPrice, formatDate } from "@/lib/utils";
import Link from "next/link";

interface LocalOrder {
    id: number;
    user_email: string;
    items: Array<{ tv_id: number; quantity: number }>;
    total: number;
    date: string;
    status: string;
}

export default function OrdersPage() {
    const [orders, setOrders] = useState<LocalOrder[]>([]);
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        const ordersData = JSON.parse(localStorage.getItem("orders") || "[]");
        setOrders(ordersData);
    }, []);

    const filteredOrders = orders.filter((order) => {
        if (filter === "all") return true;
        return order.status === filter;
    });

    const statusColor = (status: string) => {
        const colors: { [key: string]: string } = {
            pending: "bg-yellow-100 text-yellow-800",
            confirmed: "bg-blue-100 text-blue-800",
            shipped: "bg-purple-100 text-purple-800",
            delivered: "bg-green-100 text-green-800",
            cancelled: "bg-red-100 text-red-800",
        };
        return colors[status] || "bg-gray-100 text-gray-800";
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8">My Orders</h1>

            {/* Filter Buttons */}
            <div className="mb-8 flex gap-2 flex-wrap">
                {["all", "pending", "confirmed", "shipped", "delivered"].map((status) => (
                    <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`px-4 py-2 rounded-lg capitalize transition ${filter === status
                                ? "bg-blue-600 text-white"
                                : "bg-white border border-gray-300 hover:bg-gray-50"
                            }`}
                    >
                        {status}
                    </button>
                ))}
            </div>

            {/* Orders List */}
            <div className="space-y-6">
                {filteredOrders.length > 0 ? (
                    filteredOrders.map((order) => (
                        <div key={order.id} className="bg-white p-6 rounded-lg shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h2 className="text-xl font-semibold">Order #{order.id}</h2>
                                    <p className="text-gray-600">{order.user_email}</p>
                                    <p className="text-gray-600">{formatDate(order.date)}</p>
                                </div>
                                <span className={`px-4 py-2 rounded-lg font-semibold ${statusColor(order.status)}`}>
                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                </span>
                            </div>

                            <div className="border-t pt-4">
                                <p className="text-sm text-gray-600 mb-2">
                                    Items: {order.items.length} product(s)
                                </p>
                                <p className="text-2xl font-bold text-blue-600">
                                    Total: {formatPrice(order.total)}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="bg-white p-12 rounded-lg text-center">
                        <p className="text-xl text-gray-600 mb-4">
                            No {filter === "all" ? "orders" : `${filter} orders`} found
                        </p>
                        <Link
                            href="/products"
                            className="text-blue-600 hover:underline font-semibold"
                        >
                            Start Shopping
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
