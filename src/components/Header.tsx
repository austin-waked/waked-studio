"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { ArrowIcon, BrandMonogram, WakedWordmark } from "./BrandMark";

export function Header() {
  const { lang, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navItems = [
    { href: "/", label: t.nav.home, num: "01" },
    { href: "/work", label: t.nav.work, num: "02" },
    { href: "/services", label: t.nav.services, num: "03" },
    { href: "/about", label: t.nav.studio, num: "04" },
    { href: "/contact", label: t.nav.contact, num: "05" },
  ];

  return (
    <>
      <header className={`site-header ${scrolled || menuOpen ? "scrolled" : ""}`}>
        <div className="container header-inner">
          <Link
            href="/"
            className="brand-mark-link"
            onClick={() => setMenuOpen(false)}
            aria-label="WAKED Studio Home"
          >
            <span className="brand-monogram">
              <BrandMonogram size={30} />
            </span>
            <span className="brand-header-text" dir="ltr">
              WA<span className="accent-text">K</span>ED®
            </span>
          </Link>

          <nav className="header-nav" aria-label="Primary Navigation">
            {navItems.slice(1).map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`header-nav-link ${isActive ? "active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              id="lang-switcher-btn"
              className="lang-toggle"
              onClick={toggleLang}
              aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
            >
              <span className="lang-toggle-dot" />
              <span>{lang === "en" ? "عربي" : "EN"}</span>
            </button>

            <button
              type="button"
              id="menu-toggle-btn"
              className="menu-trigger"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-menu"
            >
              <span>{menuOpen ? t.nav.close : t.nav.menu}</span>
              <span className="menu-dots-grid" aria-hidden="true">
                <span className="menu-dot" />
                <span className="menu-dot red" />
                <span className="menu-dot" />
                <span className="menu-dot red" />
                <span className="menu-dot" />
                <span className="menu-dot red" />
                <span className="menu-dot" />
                <span className="menu-dot red" />
                <span className="menu-dot" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="fullscreen-menu"
        className={`menu-overlay ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="container" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 40 }}>
          <div className="menu-overlay-grid">
            <nav className="menu-big-links" aria-label="Overlay Navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="menu-big-link"
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="menu-link-num">{item.num}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            <div className="menu-meta-col">
              <div className="menu-meta-block">
                <h4>{t.nav.businessInquiries}</h4>
                <a href={`mailto:${SITE_CONFIG.email}`} className="menu-meta-link">
                  {SITE_CONFIG.email}
                </a>
                <a href={SITE_CONFIG.phoneHref} className="menu-meta-link" dir="ltr" style={{ display: "inline-block" }}>
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>

              <div className="menu-meta-block">
                <h4>{t.nav.hq}</h4>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                  {SITE_CONFIG.location[lang]}
                </p>
              </div>

              <div className="menu-meta-block">
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                  <a
                    href={SITE_CONFIG.calUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <span>{t.nav.bookCall}</span>
                    <span className="btn-arrow">
                      <ArrowIcon size={15} />
                    </span>
                  </a>
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="menu-socials">
                {SITE_CONFIG.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-chip"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              paddingTop: 20,
              borderTop: "1px solid var(--border-subtle)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <WakedWordmark className="brand-header-text" />
            <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
              © 2026 WAKED® Studio
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
