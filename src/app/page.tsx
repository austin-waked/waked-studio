"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { ArrowIcon, WakedWordmark } from "@/components/BrandMark";
import { ProjectGrid } from "@/components/ProjectGrid";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="hero">
        <div className="hero-bg-media" aria-hidden="true">
          <img
            src="/images/hero_volcanic_bg.jpg"
            alt=""
            className="hero-bg-img"
          />
          <div className="hero-bg-vignette" />
        </div>

        <div className="container hero-content animate-fade-up">
          <span className="section-label" style={{ marginBottom: 0 }}>
            {t.hero.eyebrow}
          </span>

          <h1 className="hero-title">
            {t.hero.headlineLine1}
            <br />
            {t.hero.headlineLine2}
            <br />
            <span style={{ color: "var(--text-secondary)" }}>
              {t.hero.headlineLine3}
            </span>
          </h1>

          <div className="hero-capabilities">
            {t.hero.capabilities.map((cap, i) => (
              <React.Fragment key={cap}>
                <span>{cap}</span>
                {i < t.hero.capabilities.length - 1 && (
                  <span className="hero-cap-sep" aria-hidden="true">
                    /
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="hero-ctas">
            <Link href="/contact" className="btn btn-primary" id="hero-start-cta">
              <span>{t.hero.primaryCta}</span>
              <span className="btn-arrow">
                <ArrowIcon size={15} />
              </span>
            </Link>

            <a
              href={SITE_CONFIG.calUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              id="hero-book-cta"
            >
              <span>{t.hero.secondaryCta}</span>
              <span className="btn-arrow">
                <ArrowIcon size={15} />
              </span>
            </a>
          </div>
        </div>

        <div className="container hero-bottom">
          <WakedWordmark className="wordmark-giant" />

          <div className="hero-strip">
            <p className="hero-strip-text">{t.hero.stripTitle}</p>
            <div className="hero-sectors">
              {t.hero.sectors.map((sec) => (
                <span key={sec} className="sector-tag">
                  {sec}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. STUDIO MANIFESTO / ABOUT */}
      <section className="section">
        <div className="container">
          <span className="section-label">{t.aboutHome.label}</span>

          <div className="about-grid">
            <div className="about-image-frame">
              <img
                src="/images/about_studio_editorial.jpg"
                alt="WAKED Studio Editorial Direction"
                loading="lazy"
              />
              <div className="about-image-caption">
                <span>WAKED® STUDIO</span>
                <span>ISTANBUL / GLOBAL</span>
              </div>
            </div>

            <div className="about-body">
              <h2 className="about-statement">{t.aboutHome.statement}</h2>

              <div className="pillars-grid">
                {t.aboutHome.pillars.map((pillar) => (
                  <div key={pillar.title} className="pillar-item">
                    <div className="pillar-head">
                      <span className="pillar-marker" aria-hidden="true" />
                      <h3 className="pillar-title">{pillar.title}</h3>
                    </div>
                    <p className="pillar-desc">{pillar.desc}</p>
                  </div>
                ))}
              </div>

              <div>
                <Link href="/about" className="btn btn-outline">
                  <span>{t.aboutHome.cta}</span>
                  <span className="btn-arrow">
                    <ArrowIcon size={15} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES */}
      <section className="section" id="services">
        <div className="container">
          <span className="section-label">{t.services.label}</span>

          <div className="section-header-split">
            <h2 className="section-title">{t.services.title}</h2>
            <p className="section-subtitle">{t.services.subtitle}</p>
          </div>

          <div className="services-list">
            {t.services.items.map((service) => (
              <Link
                key={service.id}
                href={`/contact?service=${service.id}`}
                className="service-row"
              >
                <span className="service-num">[{service.num}]</span>
                <h3 className="service-title">{service.title}</h3>
                <div className="service-detail">
                  <p className="service-summary">{service.summary}</p>
                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>
                        <span className="service-tag-slash">/</span>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="service-arrow-box" aria-hidden="true">
                  <ArrowIcon size={17} />
                </span>
              </Link>
            ))}
          </div>

          <div style={{ marginTop: 36, display: "flex", justifyContent: "flex-end" }}>
            <Link href="/services" className="btn btn-ghost">
              <span>{t.services.viewAll}</span>
              <span className="btn-arrow">
                <ArrowIcon size={15} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK */}
      <section className="section" id="work">
        <div className="container">
          <span className="section-label">{t.work.label}</span>

          <div className="section-header-split">
            <h2 className="section-title">
              <span className="work-heading-line">
                <span>{t.work.titleStart}</span>
                <span className="work-red-bar" aria-hidden="true" />
                <span>{t.work.titleEnd}</span>
              </span>
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
              <p className="section-subtitle">{t.work.subtitle}</p>
              <Link href="/work" className="btn btn-outline">
                <span>{t.work.viewFull}</span>
                <span className="btn-arrow">
                  <ArrowIcon size={15} />
                </span>
              </Link>
            </div>
          </div>

          <ProjectGrid showFilters />
        </div>
      </section>

      {/* 5. ENGAGEMENT MODELS (PACKAGES) */}
      <section className="section" id="engagement">
        <div className="container">
          <span className="section-label">{t.engagement.label}</span>

          <div className="section-header-split">
            <h2 className="section-title">{t.engagement.title}</h2>
            <p className="section-subtitle">{t.engagement.subtitle}</p>
          </div>

          <div className="tiers-grid">
            {t.engagement.tiers.map((tier) => (
              <div
                key={tier.code}
                className={`tier-card ${tier.featured ? "featured" : ""}`}
              >
                <div className="tier-top">
                  <div className="tier-meta">
                    <span className="tier-code">{tier.code}</span>
                    {tier.featured && (
                      <span className="tier-popular-tag">
                        {t.engagement.popular}
                      </span>
                    )}
                  </div>

                  <h3 className="tier-name">{tier.name}</h3>
                  <span className="tier-duration">{tier.duration}</span>
                  <p className="tier-desc">{tier.desc}</p>

                  <ul className="tier-features">
                    {tier.features.map((feat) => (
                      <li key={feat}>
                        <span className="tier-check" aria-hidden="true">
                          +
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={`btn ${tier.featured ? "btn-primary" : "btn-outline"}`}
                  style={{ width: "100%" }}
                >
                  <span>{t.engagement.cta}</span>
                  <span className="btn-arrow">
                    <ArrowIcon size={15} />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STUDIO PROCESS */}
      <section className="section">
        <div className="container">
          <span className="section-label">{t.process.label}</span>

          <div className="section-header-split">
            <h2 className="section-title">{t.process.title}</h2>
          </div>

          <div className="process-grid">
            {t.process.steps.map((step) => (
              <div key={step.num} className="process-step">
                <span className="process-num">{step.num}</span>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
