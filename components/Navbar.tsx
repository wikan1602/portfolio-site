"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, site } from "@/lib/site";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <header className="on-field sticky top-0 z-50 border-b border-field-line bg-field text-on-field">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link href="/" onClick={() => setIsOpen(false)} className="flex min-h-11 items-center gap-3 font-semibold tracking-tight">
          <Logo className="h-6 w-auto" />
          {site.name}
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden items-center md:flex">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isCurrent(n.href) ? "page" : undefined}
                className="flex min-h-11 items-center px-3.5 text-[15px] text-on-field-muted underline-offset-8 transition-colors hover:text-on-field aria-[current=page]:text-on-field aria-[current=page]:underline aria-[current=page]:decoration-signal aria-[current=page]:decoration-2"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <Link
            href="/contact"
            className="ml-2 hidden min-h-11 items-center border border-field-line px-5 text-[15px] font-semibold transition-colors hover:border-on-field md:flex"
          >
            Contact
          </Link>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="-mr-3 flex min-h-11 items-center px-3 font-semibold md:hidden"
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav id="mobile-menu" aria-label="Main" className="shell border-t border-field-line pb-6 pt-2 md:hidden">
          {[...NAV, { href: "/contact", label: "Contact" }].map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setIsOpen(false)}
              aria-current={isCurrent(n.href) ? "page" : undefined}
              className="block py-2.5 text-2xl font-semibold tracking-tight aria-[current=page]:text-signal"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
