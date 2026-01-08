"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Our Works", href: "#work" },
  { label: "Dynamics", href: "#dynamics" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#aboutus" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-0 w-full z-50">
      <div className="w-[90%] min-[820px]:w-[85%] min-[1000px]:w-[80%] min-[1280px]:w-[70%] mx-auto px-4 py-3 max-[500px]:py-2 flex justify-between items-center bg-black/30 text-white backdrop-blur-md rounded-2xl overflow-hidden">
        {/* LOGO */}
        <div className="flex flex-col gap-0 font-semibold font-sora">
          <p className="text-xl max-[500px]:text-[18px]">VRSA</p>
          <p className="text-lg max-[500px]:text-[16px] italic -mt-1 tracking-wide">
            Solutions
          </p>
        </div>

        {/* NAV LINKS (Desktop) */}
        <ul className="hidden min-[800px]:flex gap-6 text-base">
          {navLinks.map((link, index) => (
            <li
              key={index}
              className="cursor-pointer hover:scale-110 transition-all duration-200"
            >
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>

        {/* CTA (Desktop) */}
        <Link href="/contact-us">
          <button className="hidden min-[800px]:block cursor-pointer bg-white text-black px-4 py-1 text-lg rounded-md hover:bg-gray-100 transition">
            Contact Us
          </button>
        </Link>

        {/* Hamburger Menu (Mobile) */}
        <div
          className="block min-[800px]:hidden z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className="w-7 h-7 text-white" />
          ) : (
            <Menu className="w-7 h-7" />
          )}
        </div>
      </div>

      {/* Mobile Menu (Overlay) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed top-0 left-0 w-full h-screen bg-black text-white flex flex-col items-center justify-center space-y-8 z-40"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="absolute top-6 right-6 cursor-pointer z-50"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-8 h-8 text-white" />
            </div>

            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-medium hover:underline transition"
              >
                {link.label}
              </Link>
            ))}

            <Link href="/contact-us">
              <button
                onClick={() => setIsOpen(false)}
                className="mt-6 bg-white text-black px-6 py-2 text-lg rounded-md hover:bg-gray-100 transition"
              >
                Contact Us
              </button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
