"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

const Navbar = () => {
  const { data: session } = useSession();
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <nav className="bg-slate-900 text-white border-b border-slate-800 px-4 md:px-8 h-16 flex items-center justify-between">
      {/* Brand Logo */}
      <Link href="/" className="flex items-center gap-2.5 font-bold text-lg">
        <span className="bg-amber-500/15 border border-amber-500/30 rounded-lg px-2 py-1 text-xl">
          ☕
        </span>
        <span>
          Get Me A <span className="text-amber-400">Chai</span>
        </span>
      </Link>

      {/* Navigation Links & Auth Actions */}
      <div className="flex items-center gap-4 relative">
        <Link
          href="/"
          className="hidden sm:inline-block text-sm text-slate-300 hover:text-amber-400"
        >
          Home
        </Link>

        {session ? (
          <>
            <Link
              href="/dashboard"
              className="hidden sm:inline-block text-sm text-slate-300 hover:text-amber-400"
            >
              Dashboard
            </Link>

            <button
              onClick={() => setShowDropdown(!showDropdown)}
              onBlur={() => {
                setTimeout(() => setShowDropdown(false), 200);
              }}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm font-medium rounded-lg px-3.5 py-2 flex items-center gap-2"
            >
              <span className="text-amber-400">@</span>
              <span>{session.user.username || session.user.email}</span>
              <span className="text-xs text-slate-400">▼</span>
            </button>

            {showDropdown && (
              <div className="absolute right-0 top-12 z-20 bg-slate-900 border border-slate-700 rounded-lg shadow-lg w-44 py-2">
                <Link
                  href="/dashboard"
                  className="block px-4 py-2 text-sm hover:bg-slate-800"
                >
                  Dashboard
                </Link>
                {session.user.username && (
                  <Link
                    href={`/${session.user.username}`}
                    className="block px-4 py-2 text-sm hover:bg-slate-800"
                  >
                    Your Page
                  </Link>
                )}
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-slate-800"
                >
                  Sign out
                </button>
              </div>
            )}
          </>
        ) : (
          <Link href="/login">
            <button className="text-slate-950 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 font-semibold rounded-lg text-sm px-4 py-2">
              Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
