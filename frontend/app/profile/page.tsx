"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, ChevronRight, Save, Edit2, Lock } from "lucide-react";
import { useAuth } from "@/app/providers";
import { usersAPI, authAPI, User as UserType } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export default function ProfilePage() {
  const { user: authUser, logout } = useAuth();
  const router = useRouter();

  const [profile, setProfile] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [saveError, setSaveError] = useState("");
  const [activeTab, setActiveTab] = useState<"profile" | "security">("profile");

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    address: "",
    city: "",
    postal_code: "",
  });

  const [pwForm, setPwForm] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });
  const [pwSaving, setPwSaving] = useState(false);
  const [pwMsg, setPwMsg] = useState("");
  const [pwError, setPwError] = useState("");

  useEffect(() => {
    if (!authUser) {
      router.push("/login");
      return;
    }
    usersAPI
      .getMe()
      .then((data: UserType) => {
        setProfile(data);
        setForm({
          full_name: data.full_name || "",
          phone: data.phone || "",
          address: data.address || "",
          city: data.city || "",
          postal_code: data.postal_code || "",
        });
      })
      .catch((e: unknown) => {
        if (e instanceof Error && (e as Error & { status?: number }).status === 401) {
          logout();
          router.push("/login");
        }
      })
      .finally(() => setLoading(false));
  }, [authUser, router, logout]);

  async function handleSave() {
    if (!profile) return;
    setSaving(true);
    setSaveMsg("");
    setSaveError("");
    try {
      const updated = await usersAPI.update(profile.id, form);
      setProfile(updated);
      setEditing(false);
      setSaveMsg("Profile updated successfully.");
      setTimeout(() => setSaveMsg(""), 3000);
    } catch (e: unknown) {
      setSaveError(e instanceof Error ? e.message : "Failed to save.");
    } finally {
      setSaving(false);
    }
  }

  async function handleChangePassword(e: { preventDefault(): void }) {
    e.preventDefault();
    if (pwForm.new_password !== pwForm.confirm_password) {
      setPwError("Passwords do not match.");
      return;
    }
    setPwSaving(true);
    setPwMsg("");
    setPwError("");
    try {
      await authAPI.changePassword({
        current_password: pwForm.current_password,
        new_password: pwForm.new_password,
      });
      setPwMsg("Password changed successfully.");
      setPwForm({ current_password: "", new_password: "", confirm_password: "" });
      setTimeout(() => setPwMsg(""), 3000);
    } catch (e: unknown) {
      setPwError(e instanceof Error ? e.message : "Failed to change password.");
    } finally {
      setPwSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl py-10">
        <Skeleton className="h-8 w-40 mb-8" />
        <Card>
          <CardContent className="p-6 space-y-4">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl py-10 text-center">
        <p className="text-gray-500">Could not load profile. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-600 transition-colors">
          Home
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-gray-900 font-medium">My Profile</span>
      </div>

      {/* Profile header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="size-16 rounded-full bg-blue-100 flex items-center justify-center">
          <User className="size-8 text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{profile.full_name}</h1>
          <p className="text-gray-500 text-sm">{profile.email}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6 w-fit">
        {(["profile", "security"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 text-sm font-medium rounded-lg transition-colors capitalize ${
              activeTab === tab
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab === "profile" ? "Profile Info" : "Security"}
          </button>
        ))}
      </div>

      {activeTab === "profile" && (
        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Personal Information</CardTitle>
            {!editing && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditing(true)}
                className="gap-1.5"
              >
                <Edit2 className="size-3.5" /> Edit
              </Button>
            )}
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {saveMsg && (
              <p className="text-sm text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg">
                {saveMsg}
              </p>
            )}
            {saveError && (
              <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                {saveError}
              </p>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="full_name">Full Name</Label>
                {editing ? (
                  <Input
                    id="full_name"
                    value={form.full_name}
                    onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))}
                    className="mt-1 h-10"
                  />
                ) : (
                  <p className="mt-1 text-gray-900 py-2 border-b border-gray-100">
                    {profile.full_name || "—"}
                  </p>
                )}
              </div>
              <div>
                <Label>Email</Label>
                <p className="mt-1 text-gray-900 py-2 border-b border-gray-100 text-sm text-gray-500">
                  {profile.email}
                  <span className="ml-2 text-xs bg-gray-100 px-2 py-0.5 rounded">Cannot change</span>
                </p>
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                {editing ? (
                  <Input
                    id="phone"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="+1 (555) 000-0000"
                    className="mt-1 h-10"
                  />
                ) : (
                  <p className="mt-1 text-gray-900 py-2 border-b border-gray-100">
                    {profile.phone || "—"}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                {editing ? (
                  <Input
                    id="city"
                    value={form.city}
                    onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                    placeholder="New York"
                    className="mt-1 h-10"
                  />
                ) : (
                  <p className="mt-1 text-gray-900 py-2 border-b border-gray-100">
                    {profile.city || "—"}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="address">Delivery Address</Label>
              {editing ? (
                <Input
                  id="address"
                  value={form.address}
                  onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                  placeholder="123 Main St"
                  className="mt-1 h-10"
                />
              ) : (
                <p className="mt-1 text-gray-900 py-2 border-b border-gray-100">
                  {profile.address || "—"}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="postal_code">Postal Code</Label>
              {editing ? (
                <Input
                  id="postal_code"
                  value={form.postal_code}
                  onChange={(e) => setForm((f) => ({ ...f, postal_code: e.target.value }))}
                  placeholder="10001"
                  className="mt-1 h-10 w-48"
                />
              ) : (
                <p className="mt-1 text-gray-900 py-2 border-b border-gray-100">
                  {profile.postal_code || "—"}
                </p>
              )}
            </div>

            {editing && (
              <div className="flex gap-3 pt-2">
                <Button
                  className="bg-blue-600 hover:bg-blue-700 text-white gap-1.5"
                  onClick={handleSave}
                  disabled={saving}
                >
                  <Save className="size-4" />
                  {saving ? "Saving..." : "Save Changes"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setEditing(false);
                    setSaveError("");
                    setForm({
                      full_name: profile.full_name || "",
                      phone: profile.phone || "",
                      address: profile.address || "",
                      city: profile.city || "",
                      postal_code: profile.postal_code || "",
                    });
                  }}
                >
                  Cancel
                </Button>
              </div>
            )}

            <Separator className="mt-2" />
            <div className="flex gap-4 text-sm text-gray-500">
              <div>
                <span className="text-gray-400">Member since</span>
                <p className="font-medium text-gray-700">
                  {new Date(profile.created_at).toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div>
                <Link href="/orders">
                  <Button variant="link" className="p-0 h-auto text-blue-600">
                    View my orders →
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === "security" && (
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="size-5 text-blue-600" /> Change Password
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleChangePassword} className="flex flex-col gap-4 max-w-sm">
              {pwMsg && (
                <p className="text-sm text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg">
                  {pwMsg}
                </p>
              )}
              {pwError && (
                <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                  {pwError}
                </p>
              )}
              <div>
                <Label htmlFor="current_password">Current Password</Label>
                <Input
                  id="current_password"
                  type="password"
                  value={pwForm.current_password}
                  onChange={(e) => setPwForm((f) => ({ ...f, current_password: e.target.value }))}
                  className="mt-1 h-10"
                  required
                />
              </div>
              <div>
                <Label htmlFor="new_password">New Password</Label>
                <Input
                  id="new_password"
                  type="password"
                  value={pwForm.new_password}
                  onChange={(e) => setPwForm((f) => ({ ...f, new_password: e.target.value }))}
                  className="mt-1 h-10"
                  required
                />
              </div>
              <div>
                <Label htmlFor="confirm_password">Confirm New Password</Label>
                <Input
                  id="confirm_password"
                  type="password"
                  value={pwForm.confirm_password}
                  onChange={(e) => setPwForm((f) => ({ ...f, confirm_password: e.target.value }))}
                  className="mt-1 h-10"
                  required
                />
              </div>
              <Button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white w-fit"
                disabled={pwSaving}
              >
                {pwSaving ? "Updating..." : "Update Password"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
