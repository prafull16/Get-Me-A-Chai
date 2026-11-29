import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDb from "@/db/connectDb";
import User from "@/models/User";
import Payment from "@/models/Payment";

export const dynamic = "force-dynamic";

// Fetch user profile data (either public by username, or logged-in user for dashboard)
export async function GET(request) {
  try {
    await connectDb();
    const { searchParams } = new URL(request.url);
    const username = searchParams.get("username");

    if (username) {
      // Never send razorpaysecret to public profile visitors
      const user = await User.findOne({ username })
        .select("-razorpaysecret")
        .lean();

      if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }

      return NextResponse.json({ user });
    }

    // No username query: fetch currently logged-in user's full profile for dashboard
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const currentUser = await User.findOne({ email: session.user.email }).lean();
    if (!currentUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ user: currentUser });
  } catch (error) {
    console.error("GET /api/user error:", error);
    return NextResponse.json({ error: "Failed to fetch user" }, { status: 500 });
  }
}

// Update logged-in user's profile from the Dashboard
export async function PUT(request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDb();
    const body = await request.json();

    const currentUser = await User.findOne({ email: session.user.email });
    if (!currentUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const oldUsername = currentUser.username;
    const newUsername = body.username
      ? body.username.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "")
      : oldUsername;

    if (!newUsername) {
      return NextResponse.json(
        { error: "Please enter a valid username" },
        { status: 400 }
      );
    }

    // Check if the new username is already used by someone else
    if (newUsername !== oldUsername) {
      const existingUser = await User.findOne({ username: newUsername });
      if (existingUser) {
        return NextResponse.json(
          { error: "Username already exists!" },
          { status: 400 }
        );
      }
    }

    const updatedUser = await User.findOneAndUpdate(
      { email: session.user.email },
      {
        name: body.name,
        username: newUsername,
        profilepic: body.profilepic,
        coverpic: body.coverpic,
        razorpayid: body.razorpayid,
        razorpaysecret: body.razorpaysecret,
      },
      { new: true }
    ).lean();

    // Update past payments if the creator changed their username
    if (newUsername !== oldUsername) {
      await Payment.updateMany(
        { to_user: oldUsername },
        { to_user: newUsername }
      );
    }

    console.log("Profile updated for:", newUsername);
    return NextResponse.json({ success: true, user: updatedUser });
  } catch (error) {
    console.error("PUT /api/user error:", error);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}
