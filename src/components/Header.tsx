"use client";

import React, { useState } from "react";
import { ShoppingCart, Heart, LogIn, Menu, X, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <header className="bg-white rounded-full shadow-lg px-8 py-3 w-full max-w-6xl flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="text-[#DE3163] relative flex items-center justify-center">
            <ShoppingBag className="w-8 h-8" strokeWidth={2.5} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#DE3163] rounded-full mt-1"></div>
          </div>
          <span className="text-2xl font-bold text-gray-700 tracking-tight">beep</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-[#DE3163] transition-colors">Home</Link>
          <Link href="/product/laptop" className="hover:text-[#DE3163] transition-colors">Product</Link>
          <Link href="#" className="hover:text-[#DE3163] transition-colors">Contact Us</Link>
          <Link href="#" className="hover:text-[#DE3163] transition-colors">About Us</Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="#"
            className="flex items-center gap-2 border border-gray-200 rounded-full px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <LogIn className="w-4 h-4 rotate-180" /> {/* Rotating to simulate the enter icon */}
            Register / Login
          </Link>

          <button className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 text-gray-700 transition-colors">
            <ShoppingCart className="w-4 h-4" />
          </button>

          <button className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 text-gray-700 transition-colors">
            <Heart className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 hover:bg-gray-100 rounded-full text-gray-700"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-20 left-4 right-4 bg-white rounded-2xl shadow-xl p-4 flex flex-col gap-4 lg:hidden z-40">
          <Link href="/" className="text-gray-700 hover:text-[#DE3163] p-2">Home</Link>
          <Link href="/product/laptop" className="text-gray-700 hover:text-[#DE3163] p-2">Product</Link>
          <Link href="#" className="text-gray-700 hover:text-[#DE3163] p-2">Contact Us</Link>
          <Link href="#" className="text-gray-700 hover:text-[#DE3163] p-2">About Us</Link>
          <div className="border-t pt-4 flex flex-col gap-3">
            <Link href="#" className="flex items-center gap-2 justify-center border border-gray-200 rounded-full px-4 py-2 text-sm">
              Register / Login
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
