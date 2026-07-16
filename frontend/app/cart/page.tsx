"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Minus, Plus, Trash2, ShoppingBag, ChevronRight, Truck } from "lucide-react";
import { useCart, useAuth } from "@/app/providers";
import { ordersAPI } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { getTVImage } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function CartPage() {
  const { items, remove, setQty, clear, count } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal >= 500 ? 0 : 49.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  async function handlePlaceOrder() {
    if (!user) {
      router.push("/login");
      return;
    }
    if (!address.trim()) {
      setError("Please enter a delivery address.");
      return;
    }
    setPlacing(true);
    setError("");
    try {
      await ordersAPI.create({
        delivery_address: address,
        notes: notes || undefined,
        items: items.map((i) => ({ tv_id: i.tv_id, quantity: i.quantity })),
      });
      clear();
      router.push("/orders");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to place order.");
    } finally {
      setPlacing(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-20 text-center">
        <div className="max-w-md mx-auto">
          <ShoppingBag className="size-20 text-gray-300 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Your cart is empty
          </h2>
          <p className="text-gray-500 mb-8">
            Looks like you haven't added any TVs yet.
          </p>
          <Link href="/products">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white h-11 px-8">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-600 transition-colors">
          Home
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-gray-900 font-medium">Cart</span>
      </div>

      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Shopping Cart{" "}
        <span className="text-gray-400 font-normal text-xl">({count} items)</span>
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {items.map((item) => (
            <Card key={item.tv_id} className="bg-white">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="relative size-24 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    <Image
                      src={getTVImage(item.tv_id)}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <div className="min-w-0">
                        <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                          {item.brand}
                        </p>
                        <Link
                          href={`/products/${item.tv_id}`}
                          className="font-semibold text-gray-900 leading-snug line-clamp-2 hover:text-blue-600 transition-colors"
                        >
                          {item.name}
                        </Link>
                      </div>
                      <button
                        onClick={() => remove(item.tv_id)}
                        className="text-gray-400 hover:text-red-500 transition-colors shrink-0 p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
                        <button
                          onClick={() => setQty(item.tv_id, item.quantity - 1)}
                          className="px-2.5 py-1.5 hover:bg-gray-100 transition-colors"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="px-3 py-1 text-sm font-semibold min-w-[2.5rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => setQty(item.tv_id, item.quantity + 1)}
                          className="px-2.5 py-1.5 hover:bg-gray-100 transition-colors"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <p className="font-bold text-gray-900">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Inline checkout form */}
          {checkoutOpen && (
            <Card className="bg-white mt-2">
              <CardHeader>
                <CardTitle>Shipping Details</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div>
                  <Label htmlFor="address">Delivery Address *</Label>
                  <Input
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="123 Main St, City, State, ZIP"
                    className="mt-1 h-10"
                  />
                </div>
                <div>
                  <Label htmlFor="notes">Order Notes (optional)</Label>
                  <Input
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special delivery instructions..."
                    className="mt-1 h-10"
                  />
                </div>
                <div>
                  <Label className="mb-2 block">Payment Method</Label>
                  <div className="flex flex-col gap-2 pl-1">
                    {[
                      { value: "cod", label: "Cash on Delivery" },
                      { value: "bank", label: "Bank Transfer" },
                      { value: "pickup", label: "Pay on Pickup" },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={opt.value}
                          checked={paymentMethod === opt.value}
                          onChange={() => setPaymentMethod(opt.value)}
                          className="text-blue-600"
                        />
                        <span className="text-sm">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                {error && (
                  <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                    {error}
                  </p>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Order summary */}
        <div>
          <Card className="sticky top-24 bg-white">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">
                  Subtotal ({count} items)
                </span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 flex items-center gap-1">
                  <Truck className="size-3" /> Shipping
                </span>
                <span
                  className={
                    shipping === 0
                      ? "text-emerald-600 font-medium"
                      : "font-medium"
                  }
                >
                  {shipping === 0 ? "FREE" : formatPrice(shipping)}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-gray-500">
                  Free shipping on orders over $500
                </p>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax (8%)</span>
                <span className="font-medium">{formatPrice(tax)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>

              {!checkoutOpen ? (
                <Button
                  className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white mt-2"
                  onClick={() => {
                    if (!user) {
                      router.push("/login");
                      return;
                    }
                    setCheckoutOpen(true);
                  }}
                >
                  Proceed to Checkout
                </Button>
              ) : (
                <>
                  <Button
                    className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white mt-2"
                    onClick={handlePlaceOrder}
                    disabled={placing}
                  >
                    {placing ? "Placing Order..." : "Place Order"}
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setCheckoutOpen(false);
                      setError("");
                    }}
                  >
                    Back to Cart
                  </Button>
                </>
              )}
              <div className="text-center pt-1">
                <Link
                  href="/products"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Continue Shopping
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
