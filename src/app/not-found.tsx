import Link from "next/link";
import { ArrowIcon } from "@/components/BrandMark";

export default function NotFound() {
  return (
    <section
      className="page-hero"
      style={{ minHeight: "78vh", display: "flex", alignItems: "center" }}
    >
      <div className="container">
        <span className="section-label">// ERROR 404 //</span>
        <h1 className="page-hero-title">
          Page not found<span className="accent-text">.</span>
        </h1>
        <p className="page-hero-desc">
          The page you are looking for does not exist or has been moved.
        </p>
        <div style={{ marginTop: 32 }}>
          <Link href="/" className="btn btn-primary">
            <span>Return to WAKED®</span>
            <span className="btn-arrow">
              <ArrowIcon size={15} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
