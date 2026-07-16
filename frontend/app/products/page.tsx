"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, X, ChevronRight } from "lucide-react";
import { productsAPI, TV, categoriesAPI, Category } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import ProductCard from "@/components/ProductCard";

const BRANDS = ["Samsung", "LG", "Sony", "TCL", "Hisense"];
const RESOLUTIONS = ["4K", "8K", "Full HD", "HD"];

type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

export default function ProductsPage() {
  return (
    <Suspense>
      <ProductsContent />
    </Suspense>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<TV[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedResolutions, setSelectedResolutions] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") ?? "");
  const [sort, setSort] = useState<SortOption>("featured");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    categoriesAPI.list().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    const q = searchParams.get("q") ?? "";
    setSearchQuery(q);
    if (q) {
      setLoading(true);
      productsAPI.search(q)
        .then(setProducts)
        .catch(() => setProducts([]))
        .finally(() => setLoading(false));
    } else {
      loadProducts();
    }
  }, [searchParams]);

  useEffect(() => {
    if (!searchParams.get("q")) loadProducts();
  }, [selectedCategory]);

  async function loadProducts() {
    setLoading(true);
    try {
      const data = selectedCategory
        ? await productsAPI.list(0, 100, selectedCategory)
        : await productsAPI.list();
      setProducts(data);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch(e: { preventDefault(): void }) {
    e.preventDefault();
    if (!searchQuery.trim()) {
      loadProducts();
      return;
    }
    setLoading(true);
    try {
      const data = await productsAPI.search(searchQuery);
      setProducts(data);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  function toggleBrand(brand: string) {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  }
  function toggleResolution(res: string) {
    setSelectedResolutions((prev) =>
      prev.includes(res) ? prev.filter((r) => r !== res) : [...prev, res]
    );
  }
  function clearFilters() {
    setSelectedCategory(null);
    setSelectedBrands([]);
    setSelectedResolutions([]);
    setSearchQuery("");
    loadProducts();
  }

  let filtered = [...products];
  if (selectedBrands.length > 0)
    filtered = filtered.filter((p) => selectedBrands.includes(p.brand));
  if (selectedResolutions.length > 0)
    filtered = filtered.filter((p) =>
      selectedResolutions.some((r) => p.resolution.includes(r))
    );
  if (searchQuery)
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
    );
  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  else if (sort === "newest")
    filtered.sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

  const activeFilterCount =
    selectedBrands.length +
    selectedResolutions.length +
    (selectedCategory ? 1 : 0);

  function FilterPanel() {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <h3 className="font-semibold text-gray-900 mb-3 text-xs uppercase tracking-wider">
            Category
          </h3>
          <div className="flex flex-col gap-1">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`text-left text-sm py-1.5 px-2 rounded-md transition-colors ${
                selectedCategory === null
                  ? "bg-blue-50 text-blue-600 font-medium"
                  : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
              }`}
            >
              All TVs
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-left text-sm py-1.5 px-2 rounded-md transition-colors ${
                  selectedCategory === cat.id
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-3 text-xs uppercase tracking-wider">
            Brand
          </h3>
          <div className="flex flex-col gap-2">
            {BRANDS.map((brand) => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                  className="rounded border-gray-300 text-blue-600 size-4"
                />
                <span className="text-sm text-gray-700">{brand}</span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-3 text-xs uppercase tracking-wider">
            Resolution
          </h3>
          <div className="flex flex-col gap-2">
            {RESOLUTIONS.map((res) => (
              <label key={res} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedResolutions.includes(res)}
                  onChange={() => toggleResolution(res)}
                  className="rounded border-gray-300 text-blue-600 size-4"
                />
                <span className="text-sm text-gray-700">{res}</span>
              </label>
            ))}
          </div>
        </div>
        {activeFilterCount > 0 && (
          <Button variant="outline" onClick={clearFilters} className="w-full">
            Clear all filters
          </Button>
        )}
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
        <span className="text-gray-900 font-medium">All TVs</span>
      </div>

      <div className="flex gap-8">
        {/* Sidebar — desktop */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24 bg-white rounded-xl p-5 shadow-sm ring-1 ring-gray-200">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-gray-900">Filters</h2>
              {activeFilterCount > 0 && (
                <Badge className="bg-blue-600 text-white border-0">
                  {activeFilterCount}
                </Badge>
              )}
            </div>
            <FilterPanel />
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Search + Sort + Mobile filter toggle */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <form onSubmit={handleSearch} className="flex gap-2 flex-1">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                <Input
                  placeholder="Search TVs by name or brand..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9"
                />
              </div>
              <Button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white shrink-0"
              >
                Search
              </Button>
            </form>
            <div className="flex gap-2">
              <Select
                value={sort}
                onValueChange={(v) => setSort(v as SortOption)}
              >
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden gap-2">
                    <SlidersHorizontal className="size-4" />
                    Filters{" "}
                    {activeFilterCount > 0 && `(${activeFilterCount})`}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72 p-6 pt-12">
                  <SheetHeader className="px-0 pb-4">
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <FilterPanel />
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Active filter badges */}
          {(selectedBrands.length > 0 ||
            selectedResolutions.length > 0 ||
            selectedCategory) && (
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedBrands.map((b) => (
                <Badge
                  key={b}
                  variant="secondary"
                  className="gap-1 cursor-pointer pr-1.5"
                  onClick={() => toggleBrand(b)}
                >
                  {b} <X className="size-3" />
                </Badge>
              ))}
              {selectedResolutions.map((r) => (
                <Badge
                  key={r}
                  variant="secondary"
                  className="gap-1 cursor-pointer pr-1.5"
                  onClick={() => toggleResolution(r)}
                >
                  {r} <X className="size-3" />
                </Badge>
              ))}
              {selectedCategory &&
                categories.find((c) => c.id === selectedCategory) && (
                  <Badge
                    variant="secondary"
                    className="gap-1 cursor-pointer pr-1.5"
                    onClick={() => setSelectedCategory(null)}
                  >
                    {categories.find((c) => c.id === selectedCategory)!.name}{" "}
                    <X className="size-3" />
                  </Badge>
                )}
            </div>
          )}

          <p className="text-sm text-gray-500 mb-5">
            {loading ? "Loading..." : `${filtered.length} TVs found`}
          </p>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl overflow-hidden ring-1 ring-gray-200"
                >
                  <Skeleton className="h-52 w-full rounded-none" />
                  <div className="p-4 space-y-3">
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-9 w-full mt-2" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg mb-4">
                No TVs match your filters.
              </p>
              <Button onClick={clearFilters} variant="outline">
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((tv) => (
                <ProductCard key={tv.id} tv={tv} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
