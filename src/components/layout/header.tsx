"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Brand } from "@/components/ui/brand";
import { NAV_ITEMS } from "@/lib/site";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      data-testid="site-navbar"
      className="fixed inset-x-0 top-0 z-50 bg-transparent transition-colors duration-500"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Brand />
        <nav className="hidden items-center gap-10 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-testid={`nav-link-${item.label.toLowerCase()}`}
              aria-current={item.href === "/" ? "page" : undefined}
              className={`link-underline font-body text-[14px] tracking-wide transition-colors duration-300 ${
                item.href === "/" ? "text-[#1a1a1a]" : "text-[#666] hover:text-[#1a1a1a]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <Link
            href="/contact"
            data-testid="nav-contact-cta"
            className="inline-flex h-10 items-center rounded-full bg-[#1a1a1a] px-5 text-[13px] tracking-wide text-white transition-colors duration-300 hover:bg-[#333]"
          >
            Contact
          </Link>
        </div>
        <button
          type="button"
          data-testid="nav-mobile-toggle"
          className="-mr-2 p-2 text-[#1a1a1a] md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>
      {isOpen ? (
        <div className="mx-4 rounded-2xl border border-black/5 bg-white/95 px-5 py-5 shadow-2xl backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-4">
            {[...NAV_ITEMS, { label: "Contact", href: "/contact" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-[14px] tracking-wide text-[#1a1a1a]"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
