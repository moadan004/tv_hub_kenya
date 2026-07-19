"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Package, ChevronRight, ShoppingBag } from "lucide-react";
import { useAuth } from "@/app/providers";
import { ordersAPI, Order } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  confirmed: "bg-blue-100 text-blue-700",
  processing: "bg-purple-100 text-purple-700",
  shipped: "bg-indigo-100 text-indigo-700",
  delivered: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-red-100 text-red-700",
};

function StatusBadge({ status }: { status: string }) {
  const cls = STATUS_STYLES[status.toLowerCase()] ?? "bg-gray-100 text-gray-700";
  return (
    <span
      className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${cls}`}
    >
      {status}
    </span>
  );
}

export default function OrdersPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    if (!user) {
      router.push("/login");
      return;
    }
    ordersAPI
      .getMyOrders()
      .then(setOrders)
      .catch((e: unknown) => {
        if (e instanceof Error && (e as Error & { status?: number }).status === 401) {
          logout();
          router.push("/login");
        } else {
          setOrders([]);
        }
      })
      .finally(() => setLoading(false));
  }, [user, router, logout]);

  const filtered =
    filter === "all"
      ? orders
      : orders.filter((o) => o.status.toLowerCase() === filter);

  const statusCounts = orders.reduce<Record<string, number>>((acc, o) => {
    const s = o.status.toLowerCase();
    acc[s] = (acc[s] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-600 transition-colors">
          Home
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-gray-900 font-medium">My Orders</span>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          <p className="text-gray-500 mt-1">{orders.length} total orders</p>
        </div>
        <Link href="/products">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
            <ShoppingBag className="size-4" /> Shop More
          </Button>
        </Link>
      </div>

      {/* Status filter tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {["all", "pending", "confirmed", "delivered", "cancelled"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
              filter === s
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600"
            }`}
          >
            {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
            {s !== "all" && statusCounts[s] && (
              <span className="ml-1.5 text-xs opacity-75">({statusCounts[s]})</span>
            )}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col gap-4">
          {[0, 1, 2].map((i) => (
            <Card key={i} className="bg-white">
              <CardContent className="p-5">
                <div className="flex justify-between mb-3">
                  <Skeleton className="h-5 w-28" />
                  <Skeleton className="h-5 w-20" />
                </div>
                <Skeleton className="h-4 w-48 mb-2" />
                <Skeleton className="h-4 w-32" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <Package className="size-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 mb-1">
            {filter === "all" ? "No orders yet" : `No ${filter} orders`}
          </h3>
          <p className="text-gray-500 mb-6">
            {filter === "all"
              ? "Start shopping to see your orders here."
              : "No orders match this filter."}
          </p>
          <Link href="/products">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Browse TVs
            </Button>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map((order) => (
            <Card key={order.id} className="bg-white hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 rounded-xl p-2.5">
                      <Package className="size-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Order #{order.id}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(order.order_date || order.created_at).toLocaleDateString(
                          "en-US",
                          { year: "numeric", month: "long", day: "numeric" }
                        )}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={order.status} />
                </div>

                {order.items && order.items.length > 0 && (
                  <div className="bg-gray-50 rounded-lg px-4 py-3 mb-3 text-sm text-gray-600">
                    {order.items.length === 1
                      ? `${order.items[0].quantity}x item`
                      : `${order.items.reduce((s, i) => s + i.quantity, 0)} items across ${order.items.length} products`}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    {order.delivery_address && (
                      <p className="text-xs text-gray-500 line-clamp-1">
                        📍 {order.delivery_address}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-bold text-gray-900 text-lg">
                      {formatPrice(order.total_amount)}
                    </p>
                    {order.status === "pending" && (
                      <Badge
                        variant="secondary"
                        className="text-xs bg-amber-50 text-amber-600"
                      >
                        Awaiting confirmation
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
