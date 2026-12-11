"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Menu } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { LogoLockup } from "@/components/Logo";

export default function NavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Helper to scroll smoothly if already on homepage, or let Link navigate
  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    // Check if currently on home page (e.g., "/", "/en", "/es", "/ca")
    const isHomePage = pathname === "/" || /^\/(en|es|ca)\/?$/.test(pathname);

    if (isHomePage) {
      e.preventDefault();
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        // Update URL hash without forcing page reload
        window.history.pushState(null, "", `#${targetId}`);
      }
    }
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-stone-50/90 backdrop-blur-md border-b border-stone-200/60">
      <div className="w-full px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo / Brand Name */}
        <Link href="/" className="shrink-0" aria-label="Mar i Muntanya, home">
          <LogoLockup />
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden xl:flex items-center gap-6 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-stone-600">
          <Link href="/" className="hover:text-stone-900 transition-colors">
            Home
          </Link>

          <Link href="/experiences" className="hover:text-stone-900 transition-colors">
            Experiences
          </Link>
          <Link href="/how-it-works" className="hover:text-stone-900 transition-colors">
            How it works
          </Link>

          {/* Homepage Section Anchors with Smooth Scroll Handler */}
          <Link
            href="/#chef"
            onClick={(e) => handleAnchorClick(e, "chef")}
            className="hover:text-stone-900 transition-colors"
          >
            About Chef
          </Link>
          <Link href="/menu" className="hover:text-stone-900 transition-colors">
            Menu
          </Link>
          <Link
            href="/#gallery"
            onClick={(e) => handleAnchorClick(e, "gallery")}
            className="hover:text-stone-900 transition-colors"
          >
            Gallery
          </Link>
          <Link href="/reviews" className="hover:text-stone-900 transition-colors">
            Reviews
          </Link>
          <Link
            href="/#faq"
            onClick={(e) => handleAnchorClick(e, "faq")}
            className="hover:text-stone-900 transition-colors"
          >
            FAQ
          </Link>
        </div>

        {/* Action CTA & Language Switcher */}
        <div className="hidden sm:flex items-center gap-4 shrink-0">
          <LanguageSwitcher />
          <Link
            href="/booking"
            className="px-5 py-2.5 rounded-sm bg-stone-900 text-stone-50 font-heading uppercase tracking-[0.16em] text-sm font-medium hover:bg-stone-800 transition-all shadow-sm hover:shadow"
          >
            Reservation
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="xl:hidden p-2 text-stone-700 hover:text-stone-900"
          aria-label="Toggle Navigation"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-stone-50 border-b border-stone-200 px-6 py-6 space-y-4">
          <div className="flex flex-col gap-4 text-base font-medium text-stone-700">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
              Home
            </Link>
            <Link href="/services" onClick={() => setIsMobileMenuOpen(false)}>
              Services
            </Link>
            <Link href="/experiences" onClick={() => setIsMobileMenuOpen(false)}>
              Experiences
            </Link>
            <Link href="/how-it-works" onClick={() => setIsMobileMenuOpen(false)}>
              How it works
            </Link>
            <Link
              href="/#chef"
              onClick={(e) => handleAnchorClick(e, "chef")}
            >
              About Chef
            </Link>
            <Link href="/menu" onClick={() => setIsMobileMenuOpen(false)}>
              Menu
            </Link>
            <Link
              href="/#gallery"
              onClick={(e) => handleAnchorClick(e, "gallery")}
            >
              Gallery
            </Link>
            <Link href="/reviews" onClick={() => setIsMobileMenuOpen(false)}>
              Reviews
            </Link>
            <Link
              href="/#faq"
              onClick={(e) => handleAnchorClick(e, "faq")}
            >
              FAQ
            </Link>
          </div>
          <div className="pt-4 border-t border-stone-200 flex flex-col gap-4">
            <Link
              href="/booking"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center block px-5 py-3 rounded-sm bg-stone-900 text-stone-50 font-heading uppercase tracking-[0.16em] text-sm font-medium"
            >
              Request availability
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
