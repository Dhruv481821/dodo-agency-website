"use client";

import { useReportWebVitals } from "next/web-vitals";

/** Reports privacy-friendly Core Web Vitals without cookies or third-party trackers. */
export function WebVitals() {
  useReportWebVitals((metric) => {
    if (typeof navigator === "undefined" || !navigator.sendBeacon) return;
    const payload = JSON.stringify({
      name: metric.name,
      value: Math.round(metric.value * 100) / 100,
      rating: metric.rating,
    });
    navigator.sendBeacon("/api/vitals", payload);
  });

  return null;
}
