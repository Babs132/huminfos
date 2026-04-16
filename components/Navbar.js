"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Accueil" },
    { href: "/apropos", label: "À propos" },
    { href: "/galerie", label: "Galerie" },
    { href: "/contact", label: "Contact" }
  ];

  return (
    <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4 md:gap-8">
        <Link href="/" className="text-xl font-bold text-red-600 tracking-tighter">
          HUM<span className="text-slate-800">INFOS</span>
        </Link>

        <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-red-600 transition">
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="md:hidden p-2 rounded-lg text-slate-700 bg-slate-100 hover:bg-slate-200 transition"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-slate-200 shadow-sm">
          <div className="px-4 py-4 space-y-2 text-base font-medium text-slate-700">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-2xl px-4 py-3 hover:bg-slate-100 transition"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}