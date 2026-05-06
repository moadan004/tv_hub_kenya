"use client";

import Link from "next/link";
import { useAuth, useCart } from "./providers";

export default function NavBar() {
    const { user, logout } = useAuth();
    const { count } = useCart();

    return (
        <nav className="bg-gray-900 text-white sticky top-0 z-50 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link href="/" className="font-bold text-2xl text-blue-400">
                        📺 TV Shop
                    </Link>
                    <div className="flex gap-6 items-center">
                        <Link href="/products" className="hover:text-blue-400 transition">
                            Products
                        </Link>
                        {user && (
                            <Link href="/orders" className="hover:text-blue-400 transition">
                                Orders
                            </Link>
                        )}
                        <Link href="/cart" className="hover:text-blue-400 transition">
                            Cart {count > 0 && (
                                <span className="ml-1 bg-blue-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                    {count}
                                </span>
                            )}
                        </Link>
                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link href="/profile" className="hover:text-blue-400 transition text-sm">
                                    {user.full_name}
                                </Link>
                                <button
                                    onClick={logout}
                                    className="text-gray-400 hover:text-white text-sm transition"
                                >
                                    Sign out
                                </button>
                            </div>
                        ) : (
                            <Link
                                href="/login"
                                className="bg-blue-600 hover:bg-blue-700 px-4 py-1.5 rounded-lg text-sm transition"
                            >
                                Sign in
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
