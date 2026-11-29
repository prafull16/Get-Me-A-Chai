"use client";
import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";

const DashboardPage = () => {
  const { data: session, status, update } = useSession();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    profilepic: "",
    coverpic: "",
    razorpayid: "",
    razorpaysecret: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      getData();
    }
  }, [status, router]);

  // Fetch logged-in user's data from MongoDB
  const getData = async () => {
    try {
      const res = await fetch("/api/user");
      const data = await res.json();
      if (res.ok && data.user) {
        setForm({
          name: data.user.name || "",
          email: data.user.email || "",
          username: data.user.username || "",
          profilepic: data.user.profilepic || "",
          coverpic: data.user.coverpic || "",
          razorpayid: data.user.razorpayid || "",
          razorpaysecret: data.user.razorpaysecret || "",
        });
      }
    } catch (error) {
      console.error("Failed to load user profile:", error);
      toast.error("Could not load your profile");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/user", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to update profile");
        return;
      }

      // Refresh session so updated username appears in Navbar
      await update();
      console.log("Profile saved:", data.user);
      toast.success("Profile updated!");
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Something went wrong");
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="text-center py-20 text-slate-400">
        Loading your dashboard...
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Creator Dashboard</h1>
          <p className="text-slate-400 text-sm">
            Update your chai page details and Razorpay test keys
          </p>
        </div>

        {form.username && (
          <Link
            href={`/${form.username}`}
            className="text-sm bg-slate-900 hover:bg-slate-800 border border-slate-700 text-amber-400 px-4 py-2 rounded-lg text-center"
          >
            View Public Page &rarr;
          </Link>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Details Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold border-b border-slate-800 pb-2">
            Profile Settings
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block mb-1 text-sm font-medium text-slate-300">
                Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
              />
            </div>

            <div>
              <label htmlFor="username" className="block mb-1 text-sm font-medium text-slate-300">
                Username
              </label>
              <input
                type="text"
                name="username"
                id="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Enter your username"
                className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block mb-1 text-sm font-medium text-slate-300">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={form.email}
              onChange={handleChange}
              readOnly
              className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 text-sm cursor-not-allowed"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="profilepic" className="block mb-1 text-sm font-medium text-slate-300">
                Profile Picture URL
              </label>
              <input
                type="text"
                name="profilepic"
                id="profilepic"
                value={form.profilepic}
                onChange={handleChange}
                placeholder="https://example.com/avatar.jpg"
                className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
              />
            </div>

            <div>
              <label htmlFor="coverpic" className="block mb-1 text-sm font-medium text-slate-300">
                Cover Picture URL
              </label>
              <input
                type="text"
                name="coverpic"
                id="coverpic"
                value={form.coverpic}
                onChange={handleChange}
                placeholder="https://example.com/cover.jpg"
                className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
              />
            </div>
          </div>
        </div>

        {/* Razorpay Credentials Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <div className="border-b border-slate-800 pb-2">
            <h2 className="text-lg font-semibold">Razorpay Keys (Test Mode)</h2>
            <p className="text-xs text-slate-400">
              Used to receive chai payments from your supporters
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="razorpayid" className="block mb-1 text-sm font-medium text-slate-300">
                Razorpay ID
              </label>
              <input
                type="text"
                name="razorpayid"
                id="razorpayid"
                value={form.razorpayid}
                onChange={handleChange}
                placeholder="rzp_test_..."
                className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
              />
            </div>

            <div>
              <label htmlFor="razorpaysecret" className="block mb-1 text-sm font-medium text-slate-300">
                Razorpay Secret
              </label>
              <input
                type="password"
                name="razorpaysecret"
                id="razorpaysecret"
                value={form.razorpaysecret}
                onChange={handleChange}
                placeholder="Enter your Razorpay secret"
                className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full text-slate-950 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 font-semibold rounded-lg text-sm px-5 py-3"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default DashboardPage;
