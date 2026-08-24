import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MessageSquare, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-zinc-400 border-t border-zinc-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Brand Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <Image
                src="/logo.jpeg"
                alt="RR Tours & Travels"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <span className="text-lg font-bold text-amber-400 font-serif tracking-wide block">
                RR TOURS & TRAVELS
              </span>
              <span className="text-[10px] tracking-widest text-zinc-500 uppercase block">
                Murudeshwar
              </span>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-zinc-500">
            Murudeshwar’s trusted partner for car rentals, beach getaways,
            temple darshan, and customized outstation trips.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
            Quick Navigation
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link
                href="#home"
                className="hover:text-amber-400 transition-colors"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="#about"
                className="hover:text-amber-400 transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                className="hover:text-amber-400 transition-colors"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                href="#reviews"
                className="hover:text-amber-400 transition-colors"
              >
                Reviews
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                className="hover:text-amber-400 transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Links */}
        <div>
          <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
            Contact Info
          </h4>
          <ul className="space-y-3 text-xs">
            <li>
              <a
                href="tel:9663904797"
                className="flex items-center gap-2 hover:text-amber-400 transition-colors"
              >
                <Phone size={14} className="text-amber-400" />
                <span>+91 9663904797</span>
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/919663904797?text=Hi%20RR%20Tours%20and%20Travels,%20I%20want%20to%20plan%20a%20trip."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
              >
                <MessageSquare size={14} className="text-emerald-400" />
                <span>WhatsApp: 9663904797</span>
              </a>
            </li>
            <li>
              <a
                href="mailto:Raghu143devadiga@gmail.com"
                className="flex items-center gap-2 hover:text-rose-400 transition-colors"
              >
                <Mail size={14} className="text-rose-400" />
                <span>Raghu143devadiga@gmail.com</span>
              </a>
            </li>
            <li className="flex items-start gap-2 text-zinc-500 pt-1">
              <MapPin size={14} className="text-zinc-400 shrink-0 mt-0.5" />
              <span>Murudeshwar, Uttara Kannada, Karnataka - 581350</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-zinc-900 pt-8 text-center text-xs text-zinc-600">
        &copy; {new Date().getFullYear()} RR Tours & Travels Murudeshwar. All
        rights reserved.
      </div>
    </footer>
  );
}
