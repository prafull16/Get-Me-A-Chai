import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import connectDb from "@/db/connectDb";
import User from "@/models/User";
import Payment from "@/models/Payment";

// Create a Razorpay order and save a pending payment in MongoDB
export async function POST(request) {
  try {
    await connectDb();
    const { amount, to_user, name, message } = await request.json();

    if (!amount || Number(amount) <= 0) {
      return NextResponse.json(
        { error: "Please enter a valid amount" },
        { status: 400 }
      );
    }

    if (!name || !to_user) {
      return NextResponse.json(
        { error: "Name and recipient are required" },
        { status: 400 }
      );
    }

    // Look up the creator to get their Razorpay test keys (or fallback to .env.local)
    const user = await User.findOne({ username: to_user }).lean();
    if (!user) {
      return NextResponse.json({ error: "Creator not found" }, { status: 404 });
    }

    const keyId = user.razorpayid || process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = user.razorpaysecret || process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "Creator has not configured Razorpay keys yet" },
        { status: 400 }
      );
    }

    const instance = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    // Razorpay expects amount in paise (1 INR = 100 paise)
    const options = {
      amount: Math.round(Number(amount) * 100),
      currency: "INR",
    };

    const order = await instance.orders.create(options);

    // Save pending payment record with done: false
    await Payment.create({
      oid: order.id,
      amount: Number(amount),
      to_user: to_user,
      name: name,
      message: message || "",
      done: false,
    });

    console.log("Razorpay order created:", order.id);
    return NextResponse.json({ order, keyId });
  } catch (error) {
    console.error("POST /api/razorpay/create-order error:", error);
    return NextResponse.json(
      { error: "Failed to create Razorpay order" },
      { status: 500 }
    );
  }
}
