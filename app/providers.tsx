"use client";

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from "react";
import { getUser, getToken, saveAuth, clearAuth, AuthUser } from "@/lib/auth";
import { getCart, addToCart, removeFromCart, updateQuantity, clearCart, CartItem, cartCount } from "@/lib/cart";
import { authAPI } from "@/lib/api";

interface AuthContextValue {
    user: AuthUser | null;
    token: string | null;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, full_name: string) => Promise<void>;
    logout: () => void;
}

interface CartContextValue {
    items: CartItem[];
    count: number;
    add: (item: Omit<CartItem, "quantity">) => void;
    remove: (tv_id: number) => void;
    setQty: (tv_id: number, quantity: number) => void;
    clear: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const CartContext = createContext<CartContextValue | null>(null);

export function useAuth(): AuthContextValue {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within Providers");
    return ctx;
}

export function useCart(): CartContextValue {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart must be used within Providers");
    return ctx;
}

export default function Providers({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [items, setItems] = useState<CartItem[]>([]);

    useEffect(() => {
        setUser(getUser());
        setToken(getToken());
        setItems(getCart());
    }, []);

    const login = useCallback(async (email: string, password: string) => {
        const data = await authAPI.login({ email, password });
        const authUser: AuthUser = {
            user_id: data.user_id,
            email: data.email,
            full_name: data.full_name,
            is_admin: data.is_admin,
        };
        saveAuth(data.access_token, authUser);
        setUser(authUser);
        setToken(data.access_token);
    }, []);

    const register = useCallback(async (email: string, password: string, full_name: string) => {
        const data = await authAPI.register({ email, password, full_name });
        const authUser: AuthUser = {
            user_id: data.user_id,
            email: data.email,
            full_name: data.full_name,
            is_admin: data.is_admin,
        };
        saveAuth(data.access_token, authUser);
        setUser(authUser);
        setToken(data.access_token);
    }, []);

    const logout = useCallback(() => {
        clearAuth();
        setUser(null);
        setToken(null);
    }, []);

    const add = useCallback((item: Omit<CartItem, "quantity">) => {
        setItems(addToCart(item));
    }, []);

    const remove = useCallback((tv_id: number) => {
        setItems(removeFromCart(tv_id));
    }, []);

    const setQty = useCallback((tv_id: number, quantity: number) => {
        setItems(updateQuantity(tv_id, quantity));
    }, []);

    const clear = useCallback(() => {
        clearCart();
        setItems([]);
    }, []);

    return (
        <AuthContext.Provider value={{ user, token, login, register, logout }}>
            <CartContext.Provider value={{ items, count: cartCount(items), add, remove, setQty, clear }}>
                {children}
            </CartContext.Provider>
        </AuthContext.Provider>
    );
}
