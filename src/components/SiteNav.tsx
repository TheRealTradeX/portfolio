"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { navLinks } from "@/data/navigation";

export function SiteNav({ current }: { current?: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="wrap" id="top">
      <div className="mast"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <Link href="/" className="identity" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 42 32" fill="none" aria-hidden="true">
            <path d="M2 22v2c0 7 11 7 13-1L20 3H9 M20 30L27 3h7c10 0 7 14-2 14h-8"
              stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
          </svg>
          Jefrey Peralta
        </Link>
        <button ref={toggle} type="button" className="menu-toggle"
          aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav aria-label="Primary" data-open={open} id="navigation">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={current === href ? "page" : undefined}
              onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <a href="/resume.pdf" onClick={() => setOpen(false)}>Resume <span aria-hidden="true">↗</span></a>
          <a href="#contact" className="contact-link" onClick={() => setOpen(false)}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
