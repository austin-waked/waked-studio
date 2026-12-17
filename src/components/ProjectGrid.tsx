"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PROJECTS, ProjectCategory } from "@/data/projects";

interface ProjectGridProps {
  limit?: number;
  showFilters?: boolean;
}

export function ProjectGrid({ limit, showFilters = true }: ProjectGridProps) {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  const filters: { id: ProjectCategory; label: string }[] = [
    { id: "all", label: t.work.filters.all },
    { id: "branding", label: t.work.filters.branding },
    { id: "ecommerce", label: t.work.filters.ecommerce },
    { id: "ai", label: t.work.filters.ai },
    { id: "vfx", label: t.work.filters.vfx },
  ];

  const filtered =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <>
      <div
        className={`custom-view-cursor ${cursor.visible ? "visible" : ""}`}
        style={{ left: cursor.x, top: cursor.y }}
        aria-hidden="true"
      >
        {t.work.viewCase} ↗
      </div>

      {showFilters && (
        <div className="filter-bar" role="tablist" aria-label="Filter projects by discipline">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === f.id}
              className={`filter-btn ${activeFilter === f.id ? "active" : ""}`}
              onClick={() => setActiveFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="project-card"
            onMouseEnter={() => setCursor((c) => ({ ...c, visible: true }))}
            onMouseLeave={() => setCursor((c) => ({ ...c, visible: false }))}
            onMouseMove={(e) =>
              setCursor({ x: e.clientX, y: e.clientY, visible: true })
            }
          >
            <div className="project-media-wrap">
              <img
                src={project.image}
                alt={`${project.title} — ${project.subtitle[lang]}`}
                className="project-media-img"
                loading="lazy"
              />
              <span className="project-badge-overlay">
                {project.categoryLabel[lang]}
              </span>
              <span className="project-view-pill">{t.work.viewCase} ↗</span>
            </div>

            <div className="project-meta-row">
              <h3 className="project-title">{project.title}</h3>
              <span className="project-year">{project.year}</span>
            </div>

            <p className="project-subtitle">{project.subtitle[lang]}</p>

            <div className="project-tags-row">
              {project.tags[lang].map((tag) => (
                <span key={tag} className="project-tag-chip">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
