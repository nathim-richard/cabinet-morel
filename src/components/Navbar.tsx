"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/prestations", label: "Prestations" },
  { href: "/equipe", label: "Équipe" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-forest/10">
      <div className="section-container flex items-center justify-between h-16">

        {/* Logo */}
        <Link href="/" className="font-serif text-base font-medium tracking-wide">
          Cabinet Morel{" "}
          <span className="text-sand">Kinésithérapie</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-xs tracking-widest uppercase transition-colors duration-150 ${
                pathname === href
                  ? "text-forest font-medium"
                  : "text-muted hover:text-forest"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link href="/contact" className="hidden md:block btn-primary">
          Prendre RDV
        </Link>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span className={`w-5 h-px bg-forest transition-transform ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-5 h-px bg-forest transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`w-5 h-px bg-forest transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-forest/10 bg-cream py-6 px-6 flex flex-col gap-5">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="text-sm tracking-widest uppercase text-muted hover:text-forest"
            >
              {label}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary text-center mt-2" onClick={() => setOpen(false)}>
            Prendre RDV
          </Link>
        </div>
      )}
    </header>
  );
}
