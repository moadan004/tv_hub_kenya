"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2"
    >
      <div className="flex items-center gap-2">

        {/* Input area — flex-1 + min-w-0 so it shrinks and never pushes siblings off-screen */}
        <div className="flex-1 flex items-center gap-3 px-4 min-w-0">
          <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by brand, size, resolution, model..."
            className="flex-1 min-w-0 bg-transparent outline-none text-gray-900 placeholder:text-gray-400 py-3 text-sm"
          />
        </div>

        {/* Filters shortcut */}
        <button
          type="button"
          onClick={() => router.push("/products")}
          className="hidden sm:flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg flex-shrink-0 transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span className="text-sm">Filters</span>
        </button>

        {/* Divider */}
        <div className="hidden sm:block h-6 w-px bg-gray-200 flex-shrink-0" />

        {/* Search button */}
        <Button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 rounded-xl px-6 flex-shrink-0 active:scale-95 transition-all"
        >
          <Search className="w-4 h-4 mr-2" />
          Search
        </Button>
      </div>
    </form>
  );
}
