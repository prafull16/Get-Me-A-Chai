"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { toast } from "react-toastify";

const ProfilePage = () => {
  const params = useParams();
  const username = decodeURIComponent(params.username || "");

  const [currentUser, setCurrentUser] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [form, setForm] = useState({
    name: "",
    message: "",
    amount: "",
  });

  const fetchUserAndPayments = useCallback(async () => {
    try {
      const userRes = await fetch(`/api/user?username=${encodeURIComponent(username)}`);
      if (userRes.status === 404) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      const userData = await userRes.json();
      if (userRes.ok && userData.user) {
        setCurrentUser(userData.user);
      }

      const payRes = await fetch(`/api/payments?username=${encodeURIComponent(username)}`);
      const payData = await payRes.json();
      if (payRes.ok && payData.payments) {
        setPayments(payData.payments);
      }
    } catch (error) {
      console.error("Error loading profile data:", error);
    } finally {
      setLoading(false);
    }
  }, [username]);

  // Refresh only the supporters list after a successful payment
  const fetchPayments = async () => {
    try {
      const payRes = await fetch(`/api/payments?username=${encodeURIComponent(username)}`);
      const payData = await payRes.json();
      if (payRes.ok && payData.payments) {
        setPayments(payData.payments);
      }
    } catch (error) {
      console.error("Error refreshing payments:", error);
    }
  };

  useEffect(() => {
    if (username) {
      fetchUserAndPayments();
    }

    // Check if redirected back with ?paymentdone=true
    const searchParams = new URLSearchParams(window.location.search);
    if (searchParams.get("paymentdone") === "true") {
      toast.success("Thanks for buying a chai! ☕");
      window.history.replaceState({}, "", `/${username}`);
    }
  }, [username, fetchUserAndPayments]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const pay = async (amountValue) => {
    const finalAmount = Number(amountValue);

    if (!form.name.trim()) {
      toast.error("Please enter your name first");
      return;
    }

    if (!finalAmount || finalAmount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    try {
      // 1. Create order on backend
      const orderRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: finalAmount,
          to_user: username,
          name: form.name.trim(),
          message: form.message.trim(),
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        toast.error(orderData.error || "Could not create payment order");
        return;
      }

      if (!window.Razorpay) {
        toast.error("Razorpay checkout failed to load. Please refresh.");
        return;
      }

      // 2. Open Razorpay Checkout modal
      const options = {
        key: orderData.keyId,
        amount: orderData.order.amount,
        currency: "INR",
        name: "Get Me A Chai",
        description: `Support ${currentUser?.name || username}`,
        order_id: orderData.order.id,
        handler: async function (response) {
          // 3. Verify payment signature on backend
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });

          const verifyData = await verifyRes.json();
          if (verifyData.success) {
            toast.success("Payment successful! Thanks for the chai ☕");
            setForm({ name: "", message: "", amount: "" });
            fetchPayments();
          } else {
            toast.error(verifyData.message || "Payment verification failed");
          }
        },
        prefill: {
          name: form.name,
        },
        theme: {
          color: "#d97706",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment error:", error);
      toast.error("Something went wrong with the payment");
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-slate-400">
        Loading creator profile...
      </div>
    );
  }

  if (notFound || !currentUser) {
    return (
      <div className="text-center py-20 px-4">
        <h1 className="text-3xl font-bold mb-3">User not found</h1>
        <p className="text-slate-400 mb-6">
          No creator with username @{username} exists yet.
        </p>
        <Link href="/">
          <button className="text-slate-950 bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-2.5 rounded-lg text-sm font-semibold">
            Go Home
          </button>
        </Link>
      </div>
    );
  }

  const totalRaised = payments.reduce((sum, p) => sum + Number(p.amount), 0);
  const topSupporters = payments.slice(0, 10);

  return (
    <div className="text-white max-w-5xl mx-auto px-4 py-8 space-y-8">
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
      />

      {/* Framed Cover & Left-Aligned Creator Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <img
          src={
            currentUser.coverpic ||
            "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1400&q=80"
          }
          alt="Cover"
          className="w-full h-48 md:h-64 object-cover bg-slate-800"
        />

        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Avatar & Creator Title */}
          <div className="flex items-center gap-4">
            <img
              src={
                currentUser.profilepic ||
                `https://api.dicebear.com/9.x/avataaars/svg?seed=${currentUser.username}`
              }
              alt={currentUser.username}
              className="w-20 h-20 md:w-24 md:h-24 rounded-xl border-2 border-amber-500/40 object-cover bg-slate-800"
            />
            <div>
              <h1 className="text-xl md:text-2xl font-bold">
                @{currentUser.username}
              </h1>
              <p className="text-slate-300 text-sm md:text-base">
                Let&apos;s help {currentUser.name || currentUser.username} get a chai
              </p>
            </div>
          </div>

          {/* Stats Boxes */}
          <div className="flex gap-3">
            <div className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-center min-w-[110px]">
              <p className="text-xs text-slate-400">Supporters</p>
              <p className="text-lg font-bold">{payments.length}</p>
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-center min-w-[120px]">
              <p className="text-xs text-slate-400">Total Raised</p>
              <p className="text-lg font-bold text-amber-400">₹{totalRaised}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Two Columns: Top 10 Supporters (Left) & Make a Payment (Right) */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Left Column: Top 10 Supporters */}
        <div className="md:col-span-3 bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">Top 10 Supporters</h2>

          {topSupporters.length === 0 ? (
            <div className="bg-slate-800/50 border border-slate-800 rounded-lg p-6 text-center text-slate-400 text-sm">
              No supporters yet. Be the first one to buy a chai! ☕
            </div>
          ) : (
            <ul className="space-y-3">
              {topSupporters.map((p, index) => (
                <li
                  key={p._id}
                  className="bg-slate-800 border border-slate-700 rounded-lg p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-bold bg-slate-900 text-amber-400 border border-slate-700 rounded-md px-2 py-1 mt-0.5">
                      #{index + 1}
                    </span>
                    <div className="text-sm">
                      <p className="font-semibold">{p.name}</p>
                      {p.message && (
                        <p className="text-slate-400 mt-0.5">&ldquo;{p.message}&rdquo;</p>
                      )}
                    </div>
                  </div>

                  <span className="text-sm font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 rounded-md px-2.5 py-1 whitespace-nowrap">
                    ₹{p.amount}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Right Column: Make a Payment */}
        <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-1">Make a Payment</h2>
          <p className="text-xs text-slate-400 mb-4">
            Send a warm chai with a quick note
          </p>

          {/* Quick Payment Buttons */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            <button
              type="button"
              onClick={() => {
                setForm({ ...form, amount: "10" });
                pay(10);
              }}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg py-2 text-xs font-medium"
            >
              Pay ₹10
            </button>
            <button
              type="button"
              onClick={() => {
                setForm({ ...form, amount: "20" });
                pay(20);
              }}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg py-2 text-xs font-medium"
            >
              Pay ₹20
            </button>
            <button
              type="button"
              onClick={() => {
                setForm({ ...form, amount: "30" });
                pay(30);
              }}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg py-2 text-xs font-medium"
            >
              Pay ₹30
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter Name"
              className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
            />

            <input
              type="text"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Enter Message"
              className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
            />

            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              placeholder="Enter Amount (₹)"
              className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm"
            />

            <button
              type="button"
              onClick={() => pay(form.amount)}
              className="w-full text-slate-950 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 font-semibold rounded-lg text-sm px-5 py-2.5 mt-1"
            >
              Pay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
