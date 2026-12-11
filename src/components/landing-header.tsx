"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LandingMotionLink } from "@/components/landing-motion";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#privacy", label: "Privacy" },
  { href: "#faq", label: "FAQ" },
];

export function LandingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return <header className="site-header">
    <div className="site-header-inner">
      <a href="/" className="site-brand" aria-label="Forme home"><span className="brand-mark" aria-hidden="true">f</span><span>forme</span></a>
      <nav className={`site-nav${menuOpen ? " is-open" : ""}`} id="site-navigation" aria-label="Main navigation">
        {links.map(({ href, label }) => <a href={href} key={href} onClick={closeMenu}>{label}</a>)}
      </nav>
      <LandingMotionLink className="site-nav-cta" href="/app">Build my resume</LandingMotionLink>
      <button className="site-menu-toggle" type="button" aria-controls="site-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen((open) => !open)}>
        {menuOpen ? <X size={21} strokeWidth={1.8} aria-hidden="true"/> : <Menu size={21} strokeWidth={1.8} aria-hidden="true"/>}
      </button>
    </div>
  </header>;
}
