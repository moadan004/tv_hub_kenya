import { authHeaders } from "./auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface Category {
    id: number;
    name: string;
    description?: string;
    created_at: string;
    updated_at: string;
}

export interface TV {
    id: number;
    name: string;
    description?: string;
    brand: string;
    model: string;
    price: number;
    screen_size: string;
    resolution: string;
    refresh_rate?: number;
    category_id: number;
    stock: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface User {
    id: number;
    email: string;
    full_name: string;
    phone?: string;
    address?: string;
    city?: string;
    postal_code?: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface OrderItem {
    id: number;
    order_id: number;
    tv_id: number;
    quantity: number;
    price_at_purchase: number;
    subtotal: number;
    created_at: string;
}

export interface Order {
    id: number;
    user_id: number;
    total_amount: number;
    status: string;
    order_date: string;
    delivery_address?: string;
    notes?: string;
    items: OrderItem[];
    created_at: string;
    updated_at: string;
}

// API Client for Auth
export const authAPI = {
    async register(data: { email: string; password: string; full_name: string }) {
        const res = await fetch(`${API_URL}/api/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.detail || "Registration failed");
        }
        return res.json();
    },

    async login(data: { email: string; password: string }) {
        const res = await fetch(`${API_URL}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.detail || "Login failed");
        }
        return res.json();
    },

    async changePassword(data: { current_password: string; new_password: string }) {
        const res = await fetch(`${API_URL}/api/auth/change-password`, {
            method: "POST",
            headers: { "Content-Type": "application/json", ...authHeaders() },
            body: JSON.stringify(data),
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.detail || "Failed to change password");
        }
        return res.json();
    },
};

// API Client for Categories
export const categoriesAPI = {
    async list(skip: number = 0, limit: number = 100) {
        const res = await fetch(`${API_URL}/api/categories?skip=${skip}&limit=${limit}`);
        if (!res.ok) throw new Error("Failed to fetch categories");
        return res.json();
    },

    async get(id: number) {
        const res = await fetch(`${API_URL}/api/categories/${id}`);
        if (!res.ok) throw new Error("Failed to fetch category");
        return res.json();
    },
};

// API Client for Products
export const productsAPI = {
    async list(skip: number = 0, limit: number = 100, categoryId?: number) {
        let url = `${API_URL}/api/products?skip=${skip}&limit=${limit}`;
        if (categoryId) url += `&category_id=${categoryId}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
    },

    async get(id: number) {
        const res = await fetch(`${API_URL}/api/products/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");
        return res.json();
    },

    async search(query: string, skip: number = 0, limit: number = 100) {
        const res = await fetch(
            `${API_URL}/api/products/search?q=${encodeURIComponent(query)}&skip=${skip}&limit=${limit}`
        );
        if (!res.ok) throw new Error("Failed to search products");
        return res.json();
    },
};

// API Client for Users
export const usersAPI = {
    async getMe() {
        const res = await fetch(`${API_URL}/api/users/me`, {
            headers: authHeaders(),
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw Object.assign(new Error(err.detail || "Failed to fetch profile"), { status: res.status });
        }
        return res.json();
    },

    async get(id: number) {
        const res = await fetch(`${API_URL}/api/users/${id}`, {
            headers: authHeaders(),
        });
        if (!res.ok) throw new Error("Failed to fetch user");
        return res.json();
    },

    async update(id: number, userData: Partial<User>) {
        const res = await fetch(`${API_URL}/api/users/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json", ...authHeaders() },
            body: JSON.stringify(userData),
        });
        if (!res.ok) throw new Error("Failed to update user");
        return res.json();
    },

    async getStats(id: number) {
        const res = await fetch(`${API_URL}/api/users/${id}/stats`, {
            headers: authHeaders(),
        });
        if (!res.ok) throw new Error("Failed to fetch user stats");
        return res.json();
    },
};

// API Client for Orders
export const ordersAPI = {
    async getMyOrders(skip: number = 0, limit: number = 100) {
        const res = await fetch(`${API_URL}/api/orders/my?skip=${skip}&limit=${limit}`, {
            headers: authHeaders(),
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw Object.assign(new Error(err.detail || "Failed to fetch orders"), { status: res.status });
        }
        return res.json();
    },

    async get(id: number) {
        const res = await fetch(`${API_URL}/api/orders/${id}`, {
            headers: authHeaders(),
        });
        if (!res.ok) throw new Error("Failed to fetch order");
        return res.json();
    },

    async create(orderData: {
        delivery_address?: string;
        notes?: string;
        items: Array<{ tv_id: number; quantity: number }>;
    }) {
        const res = await fetch(`${API_URL}/api/orders`, {
            method: "POST",
            headers: { "Content-Type": "application/json", ...authHeaders() },
            body: JSON.stringify(orderData),
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.detail || "Failed to create order");
        }
        return res.json();
    },

    async cancel(id: number) {
        const res = await fetch(`${API_URL}/api/orders/${id}/cancel`, {
            method: "POST",
            headers: authHeaders(),
        });
        if (!res.ok) throw new Error("Failed to cancel order");
        return res.json();
    },
};
