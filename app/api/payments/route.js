import { NextResponse } from "next/server";
import connectDb from "@/db/connectDb";
import Payment from "@/models/Payment";

export const dynamic = "force-dynamic";

// Fetch completed payments for a given creator username
export async function GET(request) {
  try {
    await connectDb();
    const { searchParams } = new URL(request.url);
    const username = searchParams.get("username");

    if (!username) {
      return NextResponse.json(
        { error: "Username is required" },
        { status: 400 }
      );
    }

    // Fetch all verified payments sorted by highest amount first
    const payments = await Payment.find({ to_user: username, done: true })
      .sort({ amount: -1 })
      .lean();

    return NextResponse.json({ payments });
  } catch (error) {
    console.error("GET /api/payments error:", error);
    return NextResponse.json(
      { error: "Failed to fetch payments" },
      { status: 500 }
    );
  }
}
