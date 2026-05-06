export const ENV_CONFIG = {
    API_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
    NODE_ENV: process.env.NODE_ENV || "development",
};

export const getStorageItem = (key: string) => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(key);
};

export const setStorageItem = (key: string, value: string) => {
    if (typeof window === "undefined") return;
    localStorage.setItem(key, value);
};

export const removeStorageItem = (key: string) => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(key);
};

export const formatPrice = (price: number): string => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(price);
};

export const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
};
