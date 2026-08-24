"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-amber-500/20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative w-12 h-12">
            <Image
              src="/logo.jpeg"
              alt="RR Tours & Travels Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div>
            <span className="text-lg sm:text-xl font-bold tracking-wider text-amber-400 block font-serif">
              RR TOURS & TRAVELS
            </span>
            <span className="text-[10px] tracking-widest text-zinc-400 uppercase block -mt-1">
              Murudeshwar
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-zinc-300">
          <Link href="#home" className="hover:text-amber-400 transition-colors">
            Home
          </Link>
          <Link
            href="#about"
            className="hover:text-amber-400 transition-colors"
          >
            About
          </Link>
          <Link
            href="#services"
            className="hover:text-amber-400 transition-colors"
          >
            Services
          </Link>
          <Link
            href="#reviews"
            className="hover:text-amber-400 transition-colors"
          >
            Reviews
          </Link>
          <Link
            href="#contact"
            className="hover:text-amber-400 transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Call CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:9663904797"
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-semibold px-5 py-2.5 rounded-full transition-all shadow-lg shadow-amber-500/20"
          >
            <Phone size={16} />
            <span>Call Now</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-zinc-300 hover:text-white p-2"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-amber-500/20 px-6 py-6 space-y-4">
          <Link
            href="#home"
            onClick={() => setIsOpen(false)}
            className="block text-zinc-200 hover:text-amber-400 text-base"
          >
            Home
          </Link>
          <Link
            href="#about"
            onClick={() => setIsOpen(false)}
            className="block text-zinc-200 hover:text-amber-400 text-base"
          >
            About
          </Link>
          <Link
            href="#services"
            onClick={() => setIsOpen(false)}
            className="block text-zinc-200 hover:text-amber-400 text-base"
          >
            Services
          </Link>
          <Link
            href="#reviews"
            onClick={() => setIsOpen(false)}
            className="block text-zinc-200 hover:text-amber-400 text-base"
          >
            Reviews
          </Link>
          <Link
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block text-zinc-200 hover:text-amber-400 text-base"
          >
            Contact
          </Link>
          <a
            href="tel:9663904797"
            className="flex items-center justify-center gap-2 bg-amber-500 text-black font-semibold py-3 rounded-xl w-full mt-4"
          >
            <Phone size={18} />
            <span>Call: 9663904797</span>
          </a>
        </div>
      )}
    </header>
  );
}
