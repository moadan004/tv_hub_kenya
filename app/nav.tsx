"use client";

import Link from "next/link";
import { Tv, ShoppingCart, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { useAuth, useCart } from "./providers";

export default function NavBar() {
  const { user, logout } = useAuth();
  const { count } = useCart();

  return (
    <nav className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-200 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 font-extrabold text-xl text-blue-600 flex-shrink-0 group">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg group-hover:bg-blue-700 transition-colors">
              <Tv className="size-4" />
            </div>
            <span className="hidden sm:block">TV Shop</span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {[
              { href: "/products", label: "Products" },
              { href: "/products", label: "Deals" },
              { href: "/products", label: "Brands" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center gap-0.5 text-sm font-medium text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-150"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-1">
            {/* Cart */}
            <div className="relative">
              <Button asChild variant="ghost" size="icon" className="hover:bg-blue-50 rounded-xl">
                <Link href="/cart" aria-label="Cart">
                  <ShoppingCart className="size-5" />
                </Link>
              </Button>
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-extrabold rounded-full size-5 flex items-center justify-center pointer-events-none leading-none">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </div>

            {/* Desktop auth */}
            {user ? (
              <div className="hidden md:flex items-center gap-1">
                <Button asChild variant="ghost" size="icon" className="hover:bg-blue-50 rounded-xl" title={user.full_name}>
                  <Link href="/profile">
                    <User className="size-5" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="text-xs rounded-xl border-gray-200 hover:border-red-300 hover:text-red-600 hover:bg-red-50 transition-all"
                >
                  Sign out
                </Button>
              </div>
            ) : (
              <Button
                asChild
                size="sm"
                className="hidden md:flex bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-sm hover:shadow-md transition-all active:scale-95"
              >
                <Link href="/login">Sign in</Link>
              </Button>
            )}

            {/* Mobile hamburger */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden hover:bg-gray-100 rounded-xl">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 p-0 pt-0">
                <div className="flex flex-col h-full">
                  {/* Header */}
                  <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-2.5">
                    <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                      <Tv className="size-4" />
                    </div>
                    <span className="font-extrabold text-lg text-blue-600">TV Shop</span>
                  </div>

                  {/* Links */}
                  <nav className="flex flex-col px-4 pt-4 gap-1 flex-1">
                    {[
                      { href: "/products", label: "Products" },
                      { href: "/products", label: "Deals" },
                      { href: "/products", label: "Brands" },
                      { href: "/cart",     label: `Cart${count > 0 ? ` (${count})` : ""}` },
                    ].map((link) => (
                      <SheetClose asChild key={link.label}>
                        <Link
                          href={link.href}
                          className="text-sm font-semibold text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-3 rounded-xl transition-all"
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}

                    {user ? (
                      <>
                        <SheetClose asChild>
                          <Link href="/profile" className="text-sm font-semibold text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-3 rounded-xl transition-all">
                            Profile — {user.full_name}
                          </Link>
                        </SheetClose>
                        <SheetClose asChild>
                          <Link href="/orders" className="text-sm font-semibold text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-3 rounded-xl transition-all">
                            My Orders
                          </Link>
                        </SheetClose>
                      </>
                    ) : null}
                  </nav>

                  {/* Bottom auth */}
                  <div className="px-4 py-5 border-t border-gray-100">
                    {user ? (
                      <button
                        onClick={logout}
                        className="w-full text-sm font-semibold text-red-500 hover:bg-red-50 py-2.5 rounded-xl transition-all"
                      >
                        Sign out
                      </button>
                    ) : (
                      <SheetClose asChild>
                        <Link
                          href="/login"
                          className="block w-full text-center text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl transition-all"
                        >
                          Sign in
                        </Link>
                      </SheetClose>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
