"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { productsAPI, TV, categoriesAPI, Category } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

export default function ProductsPage() {
    const [products, setProducts] = useState<TV[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadCategories();
    }, []);

    useEffect(() => {
        loadProducts();
    }, [selectedCategory]);

    const loadCategories = async () => {
        try {
            const data = await categoriesAPI.list();
            setCategories(data);
        } catch (err) {
            console.error("Failed to load categories:", err);
        }
    };

    const loadProducts = async () => {
        setLoading(true);
        setError("");
        try {
            const data = selectedCategory
                ? await productsAPI.list(0, 100, selectedCategory)
                : await productsAPI.list();
            setProducts(data);
        } catch (err) {
            setError("Failed to load products");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery.trim()) {
            loadProducts();
            return;
        }

        setLoading(true);
        try {
            const data = await productsAPI.search(searchQuery);
            setProducts(data);
        } catch (err) {
            setError("Search failed");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8">Our Products</h1>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mb-8">
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Search TVs..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                    >
                        Search
                    </button>
                </div>
            </form>

            {/* Categories Filter */}
            <div className="mb-8">
                <h2 className="text-lg font-semibold mb-4">Categories</h2>
                <div className="flex gap-3 flex-wrap">
                    <button
                        onClick={() => setSelectedCategory(null)}
                        className={`px-4 py-2 rounded-lg transition ${selectedCategory === null
                                ? "bg-blue-600 text-white"
                                : "bg-white border border-gray-300 hover:bg-gray-50"
                            }`}
                    >
                        All
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`px-4 py-2 rounded-lg transition ${selectedCategory === cat.id
                                    ? "bg-blue-600 text-white"
                                    : "bg-white border border-gray-300 hover:bg-gray-50"
                                }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="mb-8 p-4 bg-red-100 text-red-700 rounded-lg">
                    {error}
                </div>
            )}

            {/* Loading State */}
            {loading && (
                <div className="text-center py-12">
                    <div className="inline-block animate-spin">
                        <div className="text-4xl">⏳</div>
                    </div>
                    <p className="mt-4 text-gray-600">Loading products...</p>
                </div>
            )}

            {/* Products Grid */}
            {!loading && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.length > 0 ? (
                        products.map((product) => (
                            <Link key={product.id} href={`/products/${product.id}`}>
                                <div className="bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer h-full">
                                    <div className="bg-gray-200 h-48 rounded-t-lg flex items-center justify-center">
                                        <div className="text-6xl">📺</div>
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                                        <p className="text-gray-600 text-sm mb-2">
                                            {product.brand} {product.model}
                                        </p>
                                        <p className="text-gray-600 text-sm mb-3">
                                            {product.screen_size} • {product.resolution}
                                        </p>
                                        <div className="flex justify-between items-center">
                                            <span className="text-2xl font-bold text-blue-600">
                                                {formatPrice(product.price)}
                                            </span>
                                            <span
                                                className={`px-3 py-1 rounded text-sm font-semibold ${product.stock > 0
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12">
                            <p className="text-gray-600 text-lg">No products found</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
