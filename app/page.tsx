import Link from "next/link";
import { TV } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

async function getFeaturedProducts(): Promise<TV[]> {
    try {
        const res = await fetch("http://localhost:8000/api/products?skip=0&limit=4", {
            cache: "no-store",
        });
        if (!res.ok) return [];
        return res.json();
    } catch {
        return [];
    }
}

export default async function HomePage() {
    const featured = await getFeaturedProducts();

    return (
        <div>
            {/* Hero */}
            <section className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-24 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-5xl font-bold mb-6 tracking-tight">
                        Find Your Perfect TV
                    </h1>
                    <p className="text-xl text-blue-200 mb-10 max-w-2xl mx-auto">
                        Premium televisions from top brands — OLED, 4K, gaming, and more.
                        Free shipping on every order.
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <Link
                            href="/products"
                            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-semibold text-lg transition"
                        >
                            Shop All TVs
                        </Link>
                        <Link
                            href="/products"
                            className="border border-blue-400 hover:border-white text-blue-200 hover:text-white px-8 py-3 rounded-xl font-semibold text-lg transition"
                        >
                            View Deals
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features strip */}
            <section className="bg-slate-800 text-white py-6">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-sm">
                    <div>
                        <div className="text-2xl mb-1">🚚</div>
                        <div className="font-semibold">Free Shipping</div>
                        <div className="text-slate-400">On all orders</div>
                    </div>
                    <div>
                        <div className="text-2xl mb-1">🔒</div>
                        <div className="font-semibold">Secure Checkout</div>
                        <div className="text-slate-400">256-bit SSL</div>
                    </div>
                    <div>
                        <div className="text-2xl mb-1">↩️</div>
                        <div className="font-semibold">30-Day Returns</div>
                        <div className="text-slate-400">Hassle-free</div>
                    </div>
                    <div>
                        <div className="text-2xl mb-1">⭐</div>
                        <div className="font-semibold">Top Brands</div>
                        <div className="text-slate-400">Samsung, LG, Sony</div>
                    </div>
                </div>
            </section>

            {/* Featured products */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold text-slate-800">Featured TVs</h2>
                    <Link href="/products" className="text-blue-600 hover:underline font-semibold">
                        View all →
                    </Link>
                </div>

                {featured.length === 0 ? (
                    <p className="text-gray-500">Could not load products — make sure the backend is running.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featured.map((tv) => (
                            <Link key={tv.id} href={`/products/${tv.id}`}>
                                <div className="bg-white rounded-xl shadow hover:shadow-lg transition group h-full flex flex-col">
                                    <div className="bg-slate-100 rounded-t-xl h-44 flex items-center justify-center group-hover:bg-slate-200 transition">
                                        <span className="text-6xl">📺</span>
                                    </div>
                                    <div className="p-4 flex flex-col flex-1">
                                        <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide mb-1">
                                            {tv.brand}
                                        </p>
                                        <h3 className="font-semibold text-slate-800 mb-1 line-clamp-2 flex-1">
                                            {tv.name}
                                        </h3>
                                        <p className="text-slate-500 text-sm mb-3">
                                            {tv.screen_size} · {tv.resolution}
                                        </p>
                                        <div className="flex justify-between items-center">
                                            <span className="text-xl font-bold text-blue-600">
                                                {formatPrice(tv.price)}
                                            </span>
                                            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                                                {tv.stock > 0 ? "In Stock" : "Sold Out"}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>

            {/* CTA */}
            <section className="bg-blue-600 text-white py-16 px-4 text-center">
                <h2 className="text-3xl font-bold mb-4">Ready to upgrade your viewing experience?</h2>
                <p className="text-blue-100 mb-8 text-lg">
                    Browse our full catalog of 4K, OLED, and gaming TVs.
                </p>
                <Link
                    href="/products"
                    className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-xl font-bold text-lg transition inline-block"
                >
                    Shop Now
                </Link>
            </section>
        </div>
    );
}