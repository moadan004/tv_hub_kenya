import { getStorageItem, setStorageItem } from "./utils";

const CART_KEY = "tv_shop_cart";

export interface CartItem {
    tv_id: number;
    name: string;
    brand: string;
    price: number;
    quantity: number;
}

export function getCart(): CartItem[] {
    const raw = getStorageItem(CART_KEY);
    if (!raw) return [];
    try {
        return JSON.parse(raw) as CartItem[];
    } catch {
        return [];
    }
}

export function saveCart(items: CartItem[]): void {
    setStorageItem(CART_KEY, JSON.stringify(items));
}

export function addToCart(item: Omit<CartItem, "quantity">): CartItem[] {
    const cart = getCart();
    const existing = cart.find((i) => i.tv_id === item.tv_id);
    let updated: CartItem[];
    if (existing) {
        updated = cart.map((i) =>
            i.tv_id === item.tv_id ? { ...i, quantity: i.quantity + 1 } : i
        );
    } else {
        updated = [...cart, { ...item, quantity: 1 }];
    }
    saveCart(updated);
    return updated;
}

export function removeFromCart(tv_id: number): CartItem[] {
    const updated = getCart().filter((i) => i.tv_id !== tv_id);
    saveCart(updated);
    return updated;
}

export function updateQuantity(tv_id: number, quantity: number): CartItem[] {
    const updated =
        quantity <= 0
            ? getCart().filter((i) => i.tv_id !== tv_id)
            : getCart().map((i) => (i.tv_id === tv_id ? { ...i, quantity } : i));
    saveCart(updated);
    return updated;
}

export function clearCart(): void {
    saveCart([]);
}

export function cartTotal(items: CartItem[]): number {
    return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

export function cartCount(items: CartItem[]): number {
    return items.reduce((sum, i) => sum + i.quantity, 0);
}
