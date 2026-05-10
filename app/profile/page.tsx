"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/app/providers";
import { usersAPI, User } from "@/lib/api";
import Link from "next/link";

export default function ProfilePage() {
    const { user, logout } = useAuth();
    const [profile, setProfile] = useState<User | null>(null);
    const [formData, setFormData] = useState({
        full_name: "",
        phone: "",
        address: "",
        city: "",
        postal_code: "",
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        if (!user) {
            setLoading(false);
            return;
        }
        usersAPI
            .getMe()
            .then((data: User) => {
                setProfile(data);
                setFormData({
                    full_name: data.full_name,
                    phone: data.phone || "",
                    address: data.address || "",
                    city: data.city || "",
                    postal_code: data.postal_code || "",
                });
            })
            .catch(() => setError("Failed to load profile"))
            .finally(() => setLoading(false));
    }, [user]);

    const handleUpdate = async (e: { preventDefault(): void }) => {
        e.preventDefault();
        if (!user || !profile) return;
        setSaving(true);
        setError("");
        setSuccess("");
        try {
            const updated = await usersAPI.update(profile.id, formData);
            setProfile(updated);
            setSuccess("Profile updated successfully!");
            setTimeout(() => setSuccess(""), 3000);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Failed to update profile");
        } finally {
            setSaving(false);
        }
    };

    if (!user) {
        return (
            <div className="max-w-2xl mx-auto px-4 py-24 text-center">
                <p className="text-5xl mb-6">👤</p>
                <h1 className="text-2xl font-bold text-slate-800 mb-2">Sign in to view your profile</h1>
                <p className="text-slate-500 mb-8">Manage your account details and preferences.</p>
                <Link
                    href="/login"
                    className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                >
                    Sign In
                </Link>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="max-w-2xl mx-auto px-4 py-12 text-center">
                <p className="text-slate-500">Loading profile...</p>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto px-4 py-12">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-bold text-slate-800">My Profile</h1>
                <button
                    onClick={logout}
                    className="text-sm text-slate-500 hover:text-slate-700 border border-slate-300 px-4 py-2 rounded-lg transition"
                >
                    Sign Out
                </button>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">{error}</div>
            )}
            {success && (
                <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg">{success}</div>
            )}

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-6">
                <p className="text-sm text-slate-500">Signed in as</p>
                <p className="font-semibold text-slate-800">{user.email}</p>
                {user.is_admin && (
                    <span className="mt-1 inline-block text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">
                        Admin
                    </span>
                )}
            </div>

            <form onSubmit={handleUpdate} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h2 className="text-xl font-semibold mb-5 text-slate-800">Account Details</h2>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            value={formData.full_name}
                            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder="John Doe"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                        <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder="+1 (555) 000-0000"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                        <input
                            type="text"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder="123 Main St"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                            <input
                                type="text"
                                value={formData.city}
                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                placeholder="New York"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Postal Code</label>
                            <input
                                type="text"
                                value={formData.postal_code}
                                onChange={(e) => setFormData({ ...formData, postal_code: e.target.value })}
                                className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                placeholder="10001"
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={saving}
                    className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-slate-400"
                >
                    {saving ? "Saving..." : "Save Changes"}
                </button>
            </form>
        </div>
    );
}