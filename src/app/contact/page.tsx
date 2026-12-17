"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/data/site";
import { ArrowIcon } from "@/components/BrandMark";

function ContactFormInner() {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const cp = t.contactPage;

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>(cp.form.budgets[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const svc = searchParams.get("service");
    if (svc && ["ai", "ecommerce", "branding", "vfx"].includes(svc)) {
      setSelectedServices([svc]);
    }
  }, [searchParams]);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildWhatsAppHref = () => {
    const svcNames = t.services.items
      .filter((s) => selectedServices.includes(s.id))
      .map((s) => s.title)
      .join(", ");

    const lines = [
      `Hello WAKED® Studio!`,
      name ? `Name: ${name}` : "",
      company ? `Brand/Company: ${company}` : "",
      email ? `Email: ${email}` : "",
      svcNames ? `Services: ${svcNames}` : "",
      budget ? `Budget: ${budget}` : "",
      message ? `Project: ${message}` : "",
    ].filter(Boolean);

    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes("@") || !message.trim()) {
      setStatus("error");
      setErrorText(cp.form.errorMsg);
      return;
    }

    setStatus("submitting");
    setErrorText("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          services: selectedServices,
          budget,
          message: message.trim(),
          lang,
        }),
      });

      if (!res.ok) {
        throw new Error("Submission failed");
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorText(
        lang === "ar"
          ? "تعذّر إرسال النموذج مؤقتاً — يمكنك إرسال ملخص مشروعك فوراً عبر زر واتساب أدناه."
          : "Could not send right now — use the instant WhatsApp button below to send your brief directly."
      );
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">{cp.label}</span>
          <h1 className="page-hero-title">{cp.headline}</h1>
          <p className="page-hero-desc">{cp.subtext}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container">
          <div className="contact-grid">
            {/* LEFT DIRECT CHANNELS */}
            <div className="contact-sidebar">
              <div className="contact-card">
                <span className="section-label" style={{ marginBottom: 0 }}>
                  {cp.directInfo}
                </span>

                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                      overflowWrap: "normal",
                    }}
                  >
                    {SITE_CONFIG.email}
                  </a>

                  <a
                    href={SITE_CONFIG.phoneHref}
                    dir="ltr"
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 500,
                      color: "var(--text-secondary)",
                      width: "fit-content",
                    }}
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>

                  <p style={{ fontSize: "0.92rem", color: "var(--text-muted)" }}>
                    {SITE_CONFIG.location[lang]}
                  </p>
                </div>
              </div>

              <div
                className="contact-card"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(181, 28, 29, 0.11) 0%, #121212 65%)",
                  borderColor: "rgba(181, 28, 29, 0.45)",
                }}
              >
                <h2 style={{ fontSize: "1.35rem", fontWeight: 600 }}>
                  {cp.bookCardTitle}
                </h2>
                <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)" }}>
                  {cp.bookCardDesc}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 6 }}>
                  <a
                    href={SITE_CONFIG.calUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ width: "100%" }}
                  >
                    <span>{cp.bookCardBtn}</span>
                    <span className="btn-arrow">
                      <ArrowIcon size={15} />
                    </span>
                  </a>

                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    style={{ width: "100%" }}
                  >
                    <span>{cp.whatsappBtn}</span>
                    <span className="btn-arrow">
                      <ArrowIcon size={15} />
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT INTERACTIVE PROJECT BRIEF FORM */}
            <div className="contact-form-panel">
              {status === "success" ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 20, paddingBlock: 24 }}>
                  <span className="section-label" style={{ marginBottom: 0, color: "var(--accent-bright)" }}>
                    // 01 — CONFIRMED //
                  </span>
                  <h2 style={{ fontSize: "2rem", fontWeight: 700 }}>{cp.form.successTitle}</h2>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>
                    {cp.form.successDesc}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
                    <a
                      href={buildWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <span>{cp.whatsappBtn}</span>
                      <span className="btn-arrow">
                        <ArrowIcon size={15} />
                      </span>
                    </a>
                    <a
                      href={SITE_CONFIG.calUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline"
                    >
                      <span>{cp.bookCardBtn}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{ display: "flex", flexDirection: "column", gap: 24 }}
                  noValidate
                >
                  <div className="field-group">
                    <span className="field-label">{cp.form.servicesLabel}</span>
                    <div className="chip-select-group">
                      {t.services.items.map((svc) => {
                        const isSelected = selectedServices.includes(svc.id);
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            className={`chip-select ${isSelected ? "selected" : ""}`}
                            onClick={() => toggleService(svc.id)}
                          >
                            {svc.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="field-group">
                    <span className="field-label">{cp.form.budgetLabel}</span>
                    <div className="chip-select-group">
                      {cp.form.budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          className={`chip-select ${budget === b ? "selected" : ""}`}
                          onClick={() => setBudget(b)}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="field-group">
                      <label htmlFor="brief-name" className="field-label">
                        {cp.form.nameLabel}
                      </label>
                      <input
                        id="brief-name"
                        type="text"
                        required
                        className="field-input"
                        placeholder={cp.form.namePlaceholder}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>

                    <div className="field-group">
                      <label htmlFor="brief-email" className="field-label">
                        {cp.form.emailLabel}
                      </label>
                      <input
                        id="brief-email"
                        type="email"
                        required
                        className="field-input"
                        placeholder={cp.form.emailPlaceholder}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="brief-company" className="field-label">
                      {cp.form.companyLabel}
                    </label>
                    <input
                      id="brief-company"
                      type="text"
                      className="field-input"
                      placeholder={cp.form.companyPlaceholder}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="brief-message" className="field-label">
                      {cp.form.messageLabel}
                    </label>
                    <textarea
                      id="brief-message"
                      required
                      className="field-textarea"
                      placeholder={cp.form.messagePlaceholder}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  {status === "error" && (
                    <p style={{ color: "#ff5c5c", fontSize: "0.9rem" }}>{errorText}</p>
                  )}

                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
                    <button
                      type="submit"
                      id="submit-brief-btn"
                      className="btn btn-primary"
                      disabled={status === "submitting"}
                    >
                      <span>
                        {status === "submitting" ? cp.form.submitting : cp.form.submit}
                      </span>
                      <span className="btn-arrow">
                        <ArrowIcon size={15} />
                      </span>
                    </button>

                    <a
                      href={buildWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost"
                      style={{ fontSize: "0.86rem" }}
                    >
                      {cp.form.whatsappFallback} ↗
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="section">
        <div className="container">
          <span className="section-label">{cp.faqLabel}</span>
          <div className="section-header-split">
            <h2 className="section-title">{cp.faqTitle}</h2>
          </div>

          <div className="faq-list">
            {cp.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className={`faq-item ${isOpen ? "open" : ""}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-plus" aria-hidden="true">
                      +
                    </span>
                  </button>
                  {isOpen && <p className="faq-answer">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
      <ContactFormInner />
    </Suspense>
  );
}
