"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { ArrowIcon, WakedWordmark } from "./BrandMark";

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="footer-bg-wrap" aria-hidden="true">
        <img
          src="/images/hero_volcanic_bg.jpg"
          alt=""
          className="footer-bg-img"
        />
        <div className="footer-bg-fade" />
      </div>

      <div className="container footer-inner">
        <div className="footer-cta-block">
          <span className="section-label" style={{ marginBottom: 0 }}>
            {t.footer.readyLabel}
          </span>

          <Link href="/contact" className="footer-giant-link">
            <span>{t.footer.ctaPrefix}</span>
            <span style={{ display: "inline-flex", alignItems: "center" }}>
              {t.footer.ctaWordStart}
              <span className="footer-crimson-circle" aria-hidden="true">
                <ArrowIcon size={34} />
              </span>
              {t.footer.ctaWordEnd}
            </span>
          </Link>

          <div className="footer-cta-actions">
            <a
              href={SITE_CONFIG.calUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>{t.footer.bookCall}</span>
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
              <span>{t.footer.whatsapp}</span>
              <span className="btn-arrow">
                <ArrowIcon size={15} />
              </span>
            </a>
          </div>
        </div>

        <div className="footer-columns">
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <WakedWordmark className="wordmark-giant" />
            <p style={{ color: "var(--text-secondary)", maxWidth: 380, fontSize: "0.94rem" }}>
              {t.footer.tagline}
            </p>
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

          <div>
            <h3 className="footer-col-title">{t.footer.pagesLabel}</h3>
            <div className="footer-links">
              <Link href="/" className="footer-link">
                {t.nav.home}
              </Link>
              <Link href="/work" className="footer-link">
                {t.nav.work} (06)
              </Link>
              <Link href="/services" className="footer-link">
                {t.nav.services}
              </Link>
              <Link href="/about" className="footer-link">
                {t.nav.studio}
              </Link>
              <Link href="/contact" className="footer-link">
                {t.nav.contact}
              </Link>
            </div>
          </div>

          <div>
            <h3 className="footer-col-title">{t.footer.contactLabel}</h3>
            <div className="footer-links">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="footer-link"
                style={{ whiteSpace: "nowrap" }}
              >
                {SITE_CONFIG.email}
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="footer-link"
                dir="ltr"
                style={{ display: "inline-block", width: "fit-content" }}
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                {t.footer.whatsappDirect}
              </a>
              <span style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginTop: 4 }}>
                {SITE_CONFIG.location[lang]}
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>
            © 2026 WAKED® Studio. {t.footer.copyright}
          </span>
          <span>{t.footer.builtBy}</span>
        </div>
      </div>
    </footer>
  );
}
