"use client";

import type { SVGProps } from "react";

export function HeartDoodle({
  className = "h-5 w-5",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M12 20.6c-.35 0-.7-.12-.98-.36C7.18 16.95 3 13.38 3 8.88 3 5.96 5.28 3.7 8.05 3.7c1.62 0 3.12.78 3.95 2.02.83-1.24 2.33-2.02 3.95-2.02C18.72 3.7 21 5.96 21 8.88c0 4.5-4.18 8.07-8.02 11.36-.28.24-.63.36-.98.36Z" />
    </svg>
  );
}

export function SparkleDoodle({
  className = "h-5 w-5",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M12 2.2c.35 3.95 2.1 6.7 5.35 8.15.95.42 1.95.68 3.05.85v.6c-1.1.17-2.1.43-3.05.85C14.1 14.1 12.35 16.85 12 20.8c-.35-3.95-2.1-6.7-5.35-8.15-.95-.42-1.95-.68-3.05-.85v-.6c1.1-.17 2.1-.43 3.05-.85C9.9 8.9 11.65 6.15 12 2.2Z" />
    </svg>
  );
}

export function RibbonBow({
  className = "h-10 w-16",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 58"
      fill="none"
      className={className}
      {...props}
    >
      {/* Left tail */}
      <path
        d="M44 26 C35 34, 28 45, 22 52 C29 50, 34 50, 38 54 C42 44, 44 35, 47 28"
        fill="#f48fb1"
        stroke="#c94b7a"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right tail */}
      <path
        d="M52 26 C61 34, 68 45, 74 52 C67 50, 62 50, 58 54 C54 44, 52 35, 49 28"
        fill="#f48fb1"
        stroke="#c94b7a"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left loop */}
      <path
        d="M45 24 C34 8, 12 6, 10 20 C8 34, 28 36, 45 26 Z"
        fill="#fbb1cb"
        stroke="#c94b7a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M39 24 C30 16, 20 17, 19 22"
        stroke="#ffe0ec"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Right loop */}
      <path
        d="M51 24 C62 8, 84 6, 86 20 C88 34, 68 36, 51 26 Z"
        fill="#fbb1cb"
        stroke="#c94b7a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M57 24 C66 16, 76 17, 77 22"
        stroke="#ffe0ec"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Center knot */}
      <rect
        x="41"
        y="17"
        width="14"
        height="13"
        rx="6"
        fill="#f06292"
        stroke="#c94b7a"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function HeartOutlineDoodle({
  className = "h-5 w-5",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M12 20.2c-.3 0-.6-.1-.85-.32C7.4 16.7 3.2 13.2 3.2 8.85 3.2 6.05 5.4 3.85 8.1 3.85c1.6 0 3.05.78 3.9 2.02.85-1.24 2.3-2.02 3.9-2.02 2.7 0 4.9 2.2 4.9 5 0 4.35-4.2 7.85-7.95 11.03-.25.22-.55.32-.85.32Z" />
    </svg>
  );
}

export function FlowerDoodle({
  className = "h-6 w-6",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      fill="currentColor"
      className={className}
      {...props}
    >
      <circle cx="14" cy="7.5" r="4.3" />
      <circle cx="20.2" cy="12" r="4.3" />
      <circle cx="17.8" cy="19.3" r="4.3" />
      <circle cx="10.2" cy="19.3" r="4.3" />
      <circle cx="7.8" cy="12" r="4.3" />
      <circle cx="14" cy="14" r="3.4" fill="#fff7fa" fillOpacity="0.9" />
    </svg>
  );
}

export function StarDoodle({
  className = "h-5 w-5",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M12 2.4c.6 0 1.15.35 1.4.9l2 4.2 4.65.65c1.25.18 1.75 1.7.85 2.58l-3.38 3.25.8 4.6c.22 1.24-1.1 2.18-2.2 1.6L12 18l-4.12 2.18c-1.1.58-2.42-.36-2.2-1.6l.8-4.6-3.38-3.25c-.9-.88-.4-2.4.85-2.58l4.65-.65 2-4.2c.25-.55.8-.9 1.4-.9Z" />
    </svg>
  );
}

