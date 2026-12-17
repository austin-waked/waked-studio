"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectGrid } from "@/components/ProjectGrid";

export default function WorkPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">{t.work.label}</span>
          <h1 className="page-hero-title">
            <span className="work-heading-line">
              <span>{t.work.titleStart}</span>
              <span className="work-red-bar" aria-hidden="true" />
              <span>{t.work.titleEnd}</span>
            </span>
          </h1>
          <p className="page-hero-desc">{t.work.subtitle}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container">
          <ProjectGrid showFilters />
        </div>
      </section>
    </>
  );
}
