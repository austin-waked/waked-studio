"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowIcon } from "@/components/BrandMark";

export default function AboutPage() {
  const { t } = useLanguage();
  const ap = t.aboutPage;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">{ap.label}</span>
          <h1 className="page-hero-title">{ap.headline}</h1>
          <p className="page-hero-desc">{ap.intro}</p>

          <div className="case-hero-media" style={{ marginTop: 48 }}>
            <img
              src="/images/hero_volcanic_bg.jpg"
              alt="WAKED Studio Atmosphere"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stats-grid-3">
            {ap.stats.map((st) => (
              <div key={st.value} className="stat-card">
                <div className="stat-val">
                  <span className="accent-text">{st.value}</span>
                </div>
                <div className="stat-label">{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-frame">
              <img
                src="/images/about_studio_editorial.jpg"
                alt="WAKED Studio Editorial Visual"
              />
              <div className="about-image-caption">
                <span>WAKED®</span>
                <span>EST. ISTANBUL</span>
              </div>
            </div>

            <div className="about-body">
              <span className="section-label" style={{ marginBottom: 0 }}>
                {ap.storyLabel}
              </span>
              <h2 className="about-statement">{ap.storyP1}</h2>
              <p
                style={{
                  fontSize: "1.02rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.75,
                }}
              >
                {ap.storyP2}
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                  paddingTop: 28,
                  borderTop: "1px solid var(--border-subtle)",
                }}
              >
                <h3 style={{ fontSize: "1.25rem", fontWeight: 600 }}>
                  {ap.principlesTitle}
                </h3>

                {ap.principles.map((p) => (
                  <div
                    key={p.num}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "48px 1fr",
                      gap: 14,
                      alignItems: "start",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-geist-mono), monospace",
                        color: "var(--accent)",
                        fontSize: "0.9rem",
                      }}
                    >
                      [{p.num}]
                    </span>
                    <div>
                      <h4 style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: 6 }}>
                        {p.title}
                      </h4>
                      <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)" }}>
                        {p.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <Link href="/contact" className="btn btn-primary">
                  <span>{t.nav.startProject}</span>
                  <span className="btn-arrow">
                    <ArrowIcon size={15} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
