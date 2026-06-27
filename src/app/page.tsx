"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck, Truck, Medal, ChevronLeft, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col w-full min-h-screen bg-background relative">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/luxury_furniture_hero.png" 
          alt="Luxury Interior" 
          className="w-full h-full object-cover opacity-70 mix-blend-luminosity brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12 flex-1 flex flex-col justify-center pt-32 pb-20">
        {/* Hero Content */}
        <div className="max-w-3xl mt-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-12 h-[1px] bg-gold" />
            <span className="text-gold tracking-[0.2em] text-xs font-semibold uppercase">Crafted For Generations</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-heading text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] text-white font-normal tracking-wide mb-6 drop-shadow-lg"
          >
            Timeless Design. <br />
            <span className="italic font-light text-secondary/90">Thoughtfully Crafted.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-sm md:text-base text-gray-200 max-w-lg font-light mb-12 leading-relaxed tracking-wide drop-shadow-md"
          >
            Luxury furniture designed to transform spaces through exceptional craftsmanship, sustainable materials, and timeless elegance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-8"
          >
            <Link
              href="/collections"
              className="group flex items-center justify-between w-[260px] bg-gold text-foreground px-6 py-4 text-xs font-bold tracking-widest hover:bg-gold/90 transition-colors rounded-sm shadow-[0_4px_20px_rgba(201,169,106,0.2)]"
            >
              <span>EXPLORE COLLECTION</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/about"
              className="text-white text-xs font-bold tracking-widest border-b border-white/50 pb-1 hover:border-gold hover:text-gold transition-colors"
            >
              OUR STORY
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom Feature Bar & Pagination */}
      <div className="relative z-20 w-full mt-auto">
        {/* Pagination/Slider Controls */}
        <div className="container mx-auto px-6 md:px-12 mb-8">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex items-center gap-6 text-white text-xs tracking-widest font-medium"
          >
            <span>01</span>
            <div className="w-16 h-[1px] bg-white/20 relative">
              <div className="absolute top-0 left-0 h-full w-1/3 bg-gold" />
            </div>
            <span>03</span>
            <div className="flex gap-2 ml-4">
              <button className="w-8 h-8 flex items-center justify-center border border-white/20 hover:border-gold hover:text-gold transition-colors bg-black/20 backdrop-blur-sm rounded-sm">
                <ChevronLeft size={16} strokeWidth={1} />
              </button>
              <button className="w-8 h-8 flex items-center justify-center border border-white/20 hover:border-gold hover:text-gold transition-colors bg-black/20 backdrop-blur-sm rounded-sm">
                <ChevronRight size={16} strokeWidth={1} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Feature Bar */}
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="w-full bg-[#111111]/80 backdrop-blur-xl border-t border-white/5 py-8"
        >
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureItem 
                icon={<Leaf className="text-gold" size={24} strokeWidth={1.5} />}
                title="SUSTAINABLE MATERIALS"
                desc="Responsibly sourced, beautifully crafted."
              />
              <FeatureItem 
                icon={<Medal className="text-gold" size={24} strokeWidth={1.5} />}
                title="HANDCRAFTED EXCELLENCE"
                desc="Handcrafted by skilled artisans worldwide."
              />
              <FeatureItem 
                icon={<Truck className="text-gold" size={24} strokeWidth={1.5} />}
                title="WORLDWIDE DELIVERY"
                desc="Complimentary shipping on all orders."
              />
              <FeatureItem 
                icon={<ShieldCheck className="text-gold" size={24} strokeWidth={1.5} />}
                title="LIFETIME CRAFTSMANSHIP"
                desc="Pieces made to last for generations."
              />
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="mt-1">
        {icon}
      </div>
      <div>
        <h4 className="text-[#e0e0e0] text-xs font-bold tracking-widest mb-1.5">{title}</h4>
        <p className="text-white/50 text-xs leading-relaxed max-w-[200px]">{desc}</p>
      </div>
    </div>
  );
}
