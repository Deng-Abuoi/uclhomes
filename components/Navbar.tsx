"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { Button } from "./ui/Button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navbarSolid = isScrolled || !isHome;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        navbarSolid ? "bg-cream/95 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className={`font-serif text-2xl tracking-tight font-semibold ${navbarSolid ? "text-charcoal" : "text-white"}`}>
            uclhomes<span className="text-brand">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/properties" className={`text-sm font-medium transition-colors hover:text-brand ${navbarSolid ? "text-charcoal/80" : "text-white/90"}`}>Properties</Link>
          <Link href="/contact" className={`text-sm font-medium transition-colors hover:text-brand ${navbarSolid ? "text-charcoal/80" : "text-white/90"}`}>Contact</Link>
          <Link href="/properties" className="ml-4">
            <Button variant={navbarSolid ? "primary" : "outline"} className={!navbarSolid ? "text-white border-white/30 hover:bg-white/10" : ""}>
              Book Your Stay
            </Button>
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 -mr-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <X className={navbarSolid ? "text-charcoal" : "text-white"} />
          ) : (
            <Menu className={navbarSolid ? "text-charcoal" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-cream border-b border-charcoal/5 shadow-lg py-6 px-4 flex flex-col gap-4"
        >
          <Link href="/properties" onClick={() => setIsMobileMenuOpen(false)} className="text-charcoal font-medium text-lg">Properties</Link>
          <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="text-charcoal font-medium text-lg">Contact</Link>
          <div className="pt-4 border-t border-charcoal/10">
            <Link href="/properties" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full">Book Your Stay</Button>
            </Link>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
