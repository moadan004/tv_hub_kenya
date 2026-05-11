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
    <nav className="bg-white sticky top-0 z-50 border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-600">
            <Tv className="size-6" />
            <span>TV Shop</span>
          </Link>

          {/* Desktop center links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/products" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Products
            </Link>
            <Link href="/products" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Categories
            </Link>
            <Link href="/products" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Deals
            </Link>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-1">
            {/* Cart with badge */}
            <Link href="/cart" className="relative">
              <Button variant="ghost" size="icon">
                <ShoppingCart className="size-5" />
              </Button>
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs font-bold rounded-full size-5 flex items-center justify-center leading-none pointer-events-none">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </Link>

            {/* Desktop auth */}
            {user ? (
              <div className="hidden md:flex items-center gap-1">
                <Link href="/profile">
                  <Button variant="ghost" size="icon" title={user.full_name}>
                    <User className="size-5" />
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={logout}>
                  Sign out
                </Button>
              </div>
            ) : (
              <Link href="/login" className="hidden md:block">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white" size="sm">
                  Sign in
                </Button>
              </Link>
            )}

            {/* Mobile hamburger */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 p-6 pt-12">
                <div className="flex flex-col gap-6">
                  <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-600">
                    <Tv className="size-6" />
                    <span>TV Shop</span>
                  </Link>
                  <nav className="flex flex-col">
                    <SheetClose asChild>
                      <Link href="/products" className="text-base font-medium text-gray-700 hover:text-blue-600 py-3 border-b border-gray-100">
                        Products
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link href="/cart" className="text-base font-medium text-gray-700 hover:text-blue-600 py-3 border-b border-gray-100">
                        Cart {count > 0 && `(${count})`}
                      </Link>
                    </SheetClose>
                    {user ? (
                      <>
                        <SheetClose asChild>
                          <Link href="/profile" className="text-base font-medium text-gray-700 hover:text-blue-600 py-3 border-b border-gray-100">
                            Profile — {user.full_name}
                          </Link>
                        </SheetClose>
                        <SheetClose asChild>
                          <Link href="/orders" className="text-base font-medium text-gray-700 hover:text-blue-600 py-3 border-b border-gray-100">
                            My Orders
                          </Link>
                        </SheetClose>
                        <button
                          onClick={logout}
                          className="text-base font-medium text-gray-700 hover:text-blue-600 py-3 text-left"
                        >
                          Sign out
                        </button>
                      </>
                    ) : (
                      <SheetClose asChild>
                        <Link href="/login" className="text-base font-medium text-blue-600 py-3">
                          Sign in
                        </Link>
                      </SheetClose>
                    )}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
