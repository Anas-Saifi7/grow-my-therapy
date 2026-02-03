"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
       {/* this side logo */}
        <span className="text-lg font-medium">
          Dr. Maya Reynolds, PsyD
        </span>

        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#" className="hover:underline">Blog</a>
          <a href="#" className="hover:underline">Contact</a>
        </nav>

        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

       {/* Mobile Dropdown  */}
      {open && (
        <div className="md:hidden bg-[var(--bg-main)] border-t border-[var(--border-soft)] px-6 py-4 space-y-4">
          <a href="#" className="block text-sm">Blog</a>
          <a href="#" className="block text-sm">Contact</a>
        </div>
      )}
    </header>
  );
}
