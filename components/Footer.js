import React from "react";
import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 px-4 md:px-8 py-5">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
        <p className="font-medium text-slate-300">
          ☕ Get Me A Chai &mdash; Support creators one cup at a time
        </p>

        <div className="flex items-center gap-4">
          <Link href="/" className="hover:text-amber-400">
            Home
          </Link>
          <Link href="/login" className="hover:text-amber-400">
            Login
          </Link>
          <span>&copy; {currentYear}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
