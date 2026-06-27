"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, ShoppingBag, Search, Heart, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "COLLECTIONS", href: "/products" },
    { name: "CUSTOM FURNITURE", href: "/studio" },
    { name: "ABOUT US", href: "/about" },
    { name: "INSPIRATION", href: "/gallery" },
    { name: "CONTACT", href: "/contact" },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="w-full bg-[#111111] text-[#C1A68D] py-2 flex justify-center items-center gap-2 text-xs uppercase tracking-widest font-medium z-50 relative">
        <Sparkles size={14} />
        <span>Complimentary Worldwide Shipping on All Orders</span>
      </div>

      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-[32px] left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#111111]/90 backdrop-blur-md border-b border-white/10 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 w-[200px]">
            <img src="/logo.png" alt="Luvwood" className="h-8 md:h-12 w-auto object-contain" />
          </Link>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-12 flex-1 justify-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs font-medium hover:text-[#C1A68D] transition-colors tracking-widest ${
                  link.name === "HOME" ? "text-[#C1A68D] border-b border-[#C1A68D] pb-1" : "text-white/80"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Icons - Right */}
          <div className="hidden md:flex items-center justify-end gap-6 text-white/90 w-[200px]">
            <button className="hover:text-[#C1A68D] transition-colors"><Search size={20} strokeWidth={1.5} /></button>
            <button className="hover:text-[#C1A68D] transition-colors"><Heart size={20} strokeWidth={1.5} /></button>
            <button className="hover:text-[#C1A68D] transition-colors relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className="absolute -top-2 -right-2 bg-[#C1A68D] text-black text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">2</span>
            </button>
            <button className="hover:text-[#C1A68D] transition-colors ml-2"><Menu size={24} strokeWidth={1.5} /></button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#111111] absolute top-full left-0 w-full h-screen border-t border-white/10"
          >
            <div className="flex flex-col items-center py-12 gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-white hover:text-[#C1A68D] tracking-widest"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </motion.header>
    </>
  );
}
