"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowIcon } from "@/components/BrandMark";

export default function ServicesPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">{t.servicesPage.label}</span>
          <h1 className="page-hero-title">{t.servicesPage.headline}</h1>
          <p className="page-hero-desc">{t.services.subtitle}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container">
          <div className="services-list">
            {t.services.items.map((service) => (
              <Link
                key={service.id}
                href={`/contact?service=${service.id}`}
                className="service-row"
              >
                <span className="service-num">[{service.num}]</span>
                <h2 className="service-title">{service.title}</h2>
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
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="section-label">{t.servicesPage.stackLabel}</span>
          <div className="stats-grid-3">
            {t.servicesPage.stackGroups.map((group) => (
              <div key={group.title} className="stat-card">
                <h3 style={{ fontSize: "1.2rem", fontWeight: 600, marginBottom: 18 }}>
                  {group.title}
                </h3>
                <ul className="tier-features" style={{ paddingTop: 14 }}>
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="tier-check" aria-hidden="true">
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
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
                        <span className="tier-check">+</span>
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
    </>
  );
}
