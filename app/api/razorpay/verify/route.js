import { NextResponse } from "next/server";
import crypto from "crypto";
import connectDb from "@/db/connectDb";
import Payment from "@/models/Payment";
import User from "@/models/User";

// Verify Razorpay payment signature (supports JSON fetch and Razorpay form callback)
export async function POST(request) {
  try {
    await connectDb();

    const contentType = request.headers.get("content-type") || "";
    let razorpay_order_id = "";
    let razorpay_payment_id = "";
    let razorpay_signature = "";
    let isFormRequest = false;

    if (contentType.includes("application/json")) {
      const data = await request.json();
      razorpay_order_id = data.razorpay_order_id;
      razorpay_payment_id = data.razorpay_payment_id;
      razorpay_signature = data.razorpay_signature;
    } else {
      isFormRequest = true;
      const formData = await request.formData();
      razorpay_order_id = formData.get("razorpay_order_id");
      razorpay_payment_id = formData.get("razorpay_payment_id");
      razorpay_signature = formData.get("razorpay_signature");
    }

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { success: false, message: "Missing payment details" },
        { status: 400 }
      );
    }

    // Find the pending payment record
    const payment = await Payment.findOne({ oid: razorpay_order_id });
    if (!payment) {
      return NextResponse.json(
        { success: false, message: "Order ID not found" },
        { status: 404 }
      );
    }

    // Fetch creator's Razorpay secret (or fallback to .env.local)
    const user = await User.findOne({ username: payment.to_user }).lean();
    const secret = user?.razorpaysecret || process.env.RAZORPAY_KEY_SECRET;

    if (!secret) {
      return NextResponse.json(
        { success: false, message: "Razorpay secret not found" },
        { status: 400 }
      );
    }

    // Verify signature using HMAC SHA256
    const generatedSignature = crypto
      .createHmac("sha256", secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return NextResponse.json(
        { success: false, message: "Payment verification failed" },
        { status: 400 }
      );
    }

    // Mark payment as completed
    await Payment.findOneAndUpdate(
      { oid: razorpay_order_id },
      { done: true },
      { new: true }
    );

    console.log("Payment verified for order:", razorpay_order_id);

    if (isFormRequest) {
      return NextResponse.redirect(
        `${process.env.NEXTAUTH_URL || ""}/${payment.to_user}?paymentdone=true`
      );
    }

    return NextResponse.json({
      success: true,
      message: "Payment verified successfully",
    });
  } catch (error) {
    console.error("POST /api/razorpay/verify error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
