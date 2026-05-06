import { getStorageItem, setStorageItem, removeStorageItem } from "./utils";

const TOKEN_KEY = "tv_shop_token";
const USER_KEY = "tv_shop_user";

export interface AuthUser {
    user_id: number;
    email: string;
    full_name: string;
    is_admin: boolean;
}

export function getToken(): string | null {
    return getStorageItem(TOKEN_KEY);
}

export function getUser(): AuthUser | null {
    const raw = getStorageItem(USER_KEY);
    if (!raw) return null;
    try {
        return JSON.parse(raw) as AuthUser;
    } catch {
        return null;
    }
}

export function saveAuth(token: string, user: AuthUser): void {
    setStorageItem(TOKEN_KEY, token);
    setStorageItem(USER_KEY, JSON.stringify(user));
}

export function clearAuth(): void {
    removeStorageItem(TOKEN_KEY);
    removeStorageItem(USER_KEY);
}

export function authHeaders(): Record<string, string> {
    const token = getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
}
