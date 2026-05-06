"use client";

import { useState } from "react";
import { usersAPI } from "@/lib/api";

export default function ProfilePage() {
    const [email, setEmail] = useState("");
    const [formData, setFormData] = useState({
        full_name: "",
        phone: "",
        address: "",
        city: "",
        postal_code: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [userFound, setUserFound] = useState(false);

    const handleSearchUser = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const user = await usersAPI.getByEmail(email);
            setFormData({
                full_name: user.full_name,
                phone: user.phone || "",
                address: user.address || "",
                city: user.city || "",
                postal_code: user.postal_code || "",
            });
            setUserFound(true);
        } catch (err) {
            setError("User not found. You can create a new account below.");
            setUserFound(false);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            await usersAPI.create({
                email,
                ...formData,
            });
            setSuccess("Account created successfully!");
            setFormData({
                full_name: "",
                phone: "",
                address: "",
                city: "",
                postal_code: "",
            });
            setEmail("");
        } catch (err: any) {
            setError(err.message || "Failed to create account");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold mb-8">My Profile</h1>

            {error && (
                <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg">
                    {success}
                </div>
            )}

            {/* Search User */}
            {!userFound && (
                <form onSubmit={handleSearchUser} className="mb-8 bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-semibold mb-4">Find Your Account</h2>
                    <div className="flex gap-2 mb-4">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="your@email.com"
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                        >
                            {loading ? "Searching..." : "Search"}
                        </button>
                    </div>
                </form>
            )}

            {/* Create/Edit User Form */}
            <form onSubmit={handleCreateUser} className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-2xl font-semibold mb-6">
                    {userFound ? "Update Profile" : "Create Account"}
                </h2>

                <div className="space-y-4">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="your@email.com"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            disabled={userFound}
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={formData.full_name}
                            onChange={(e) =>
                                setFormData({ ...formData, full_name: e.target.value })
                            }
                            placeholder="John Doe"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                        <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) =>
                                setFormData({ ...formData, phone: e.target.value })
                            }
                            placeholder="+1 (555) 000-0000"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            Address
                        </label>
                        <input
                            type="text"
                            value={formData.address}
                            onChange={(e) =>
                                setFormData({ ...formData, address: e.target.value })
                            }
                            placeholder="123 Main St"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">City</label>
                            <input
                                type="text"
                                value={formData.city}
                                onChange={(e) =>
                                    setFormData({ ...formData, city: e.target.value })
                                }
                                placeholder="New York"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">
                                Postal Code
                            </label>
                            <input
                                type="text"
                                value={formData.postal_code}
                                onChange={(e) =>
                                    setFormData({ ...formData, postal_code: e.target.value })
                                }
                                placeholder="10001"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400"
                >
                    {loading ? "Processing..." : userFound ? "Update Profile" : "Create Account"}
                </button>
            </form>
        </div>
    );
}
