import React from "react";

export function BrandMonogram({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Architectural mirrored K / W monogram inspired by WAKED identity */}
      <path d="M18 4V32" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="square" />
      <path d="M5 7L16.2 18L5 29" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="square" />
      <path d="M31 7L19.8 18L31 29" stroke="#B51C1D" strokeWidth="2.6" strokeLinecap="square" />
    </svg>
  );
}

export function WakedWordmark({ className = "wordmark-giant" }: { className?: string }) {
  return (
    <span className={className} aria-label="WAKED">
      WA<span className="accent-text">K</span>ED
      <span className="wordmark-reg">®</span>
    </span>
  );
}

export function ArrowIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  );
}
