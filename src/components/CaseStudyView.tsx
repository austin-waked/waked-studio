"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectItem } from "@/data/projects";
import { ArrowIcon } from "./BrandMark";

interface CaseStudyViewProps {
  project: ProjectItem;
  nextProject: ProjectItem;
}

export function CaseStudyView({ project, nextProject }: CaseStudyViewProps) {
  const { lang, t } = useLanguage();
  const cs = t.work.caseStudy;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link
            href="/work"
            className="btn btn-ghost"
            style={{ marginBottom: 28, display: "inline-flex" }}
          >
            <span>← {cs.backToWork}</span>
          </Link>

          <div style={{ display: "block" }}>
            <span className="section-label">
              // {project.categoryLabel[lang]} · {project.year} //
            </span>
          </div>

          <h1 className="page-hero-title">{project.title}</h1>
          <p className="page-hero-desc">{project.summary[lang]}</p>

          <div className="case-meta-strip">
            <div>
              <div className="case-meta-label">{cs.client}</div>
              <div className="case-meta-val">{project.client}</div>
            </div>
            <div>
              <div className="case-meta-label">{cs.location}</div>
              <div className="case-meta-val">{project.location[lang]}</div>
            </div>
            <div>
              <div className="case-meta-label">{cs.timeline}</div>
              <div className="case-meta-val">{project.timeline[lang]}</div>
            </div>
            <div>
              <div className="case-meta-label">{cs.discipline}</div>
              <div className="case-meta-val">{project.categoryLabel[lang]}</div>
            </div>
          </div>

          <div className="case-hero-media">
            <img
              src={project.image}
              alt={`${project.title} — ${project.subtitle[lang]}`}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="section-label">// {cs.impact} //</span>
          <div className="case-metrics-grid">
            {project.metrics.map((m) => (
              <div key={m.value} className="case-metric-card">
                <div className="case-metric-val">
                  <span className="accent-text">{m.value}</span>
                </div>
                <div className="case-metric-label">{m.label[lang]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="case-story-grid">
            <div className="case-story-block">
              <span className="section-label">// 01 //</span>
              <h2>{cs.challenge}</h2>
              <p>{project.challenge[lang]}</p>
            </div>
            <div className="case-story-block">
              <span className="section-label">// 02 //</span>
              <h2>{cs.solution}</h2>
              <p>{project.solution[lang]}</p>
            </div>
          </div>

          <div style={{ marginTop: 64 }}>
            <span className="section-label">// {cs.deliverables} //</span>
            <ul className="deliverables-list">
              {project.deliverables[lang].map((item) => (
                <li key={item}>
                  <span className="pillar-marker" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 28,
              padding: "clamp(28px, 4vw, 48px)",
              background: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <div>
              <span className="section-label" style={{ marginBottom: 10 }}>
                // WAKED® STUDIO //
              </span>
              <h2
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2.4rem)",
                  fontWeight: 600,
                  maxWidth: 620,
                }}
              >
                {cs.ctaHeading}
              </h2>
            </div>

            <Link
              href={`/contact?service=${project.category}`}
              className="btn btn-primary"
            >
              <span>{cs.ctaButton}</span>
              <span className="btn-arrow">
                <ArrowIcon size={15} />
              </span>
            </Link>
          </div>

          <div
            style={{
              marginTop: 56,
              paddingTop: 32,
              borderTop: "1px solid var(--border-subtle)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 20,
            }}
          >
            <div>
              <span className="section-label" style={{ marginBottom: 6 }}>
                {cs.nextProject}
              </span>
              <Link
                href={`/work/${nextProject.slug}`}
                style={{
                  display: "block",
                  fontSize: "clamp(1.6rem, 3.2vw, 2.8rem)",
                  fontWeight: 700,
                }}
              >
                {nextProject.title} <span className="accent-text">↗</span>
              </Link>
            </div>
            <span style={{ color: "var(--text-muted)", fontSize: "0.94rem" }}>
              {nextProject.subtitle[lang]}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
