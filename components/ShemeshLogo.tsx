"use client";
import { useId } from "react";

interface Props { size?: number }

export default function ShemeshLogo({ size = 52 }: Props) {
  const uid = useId().replace(/:/g, "");
  const gId = `sg-${uid}`;
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={gId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0"  stopColor="#f5e09a" />
          <stop offset=".5" stopColor="#e2bb58" />
          <stop offset="1"  stopColor="#a8841a" />
        </linearGradient>
      </defs>
      <rect width="80" height="80" rx="14" fill="#0c3f3f" />
      <path d="M6 56 L12 42 L52 42 L58 56 Z" fill={`url(#${gId})`} />
      <circle cx="53" cy="34" r="20" fill={`url(#${gId})`} stroke="#a8841a" strokeWidth="1.5" />
      <circle cx="53" cy="34" r="14" fill="none" stroke="#0c3f3f" strokeWidth="1.5" opacity={0.35} />
      <text x="53" y="42" textAnchor="middle" fontSize={22} fontWeight={900} fill="#0c3f3f" fontFamily="serif">$</text>
    </svg>
  );
}
