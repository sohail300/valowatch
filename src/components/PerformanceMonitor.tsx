"use client";

import { useEffect } from "react";

// Web Vitals reporting function
function sendToAnalytics(metric: any) {
  // Replace with your analytics service
  if (process.env.NODE_ENV === "development") {
    console.log("Web Vital:", metric);
  }
  // Example: gtag('event', metric.name, { value: metric.value });
}

const PerformanceMonitor = () => {
  useEffect(() => {
    // Only run in development
    if (process.env.NODE_ENV !== "development") return;

    // Monitor Core Web Vitals
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === "largest-contentful-paint") {
          sendToAnalytics({
            name: "LCP",
            value: entry.startTime,
            rating:
              entry.startTime > 4000
                ? "poor"
                : entry.startTime > 2500
                ? "needs-improvement"
                : "good",
          });
        }

        if (entry.entryType === "first-input") {
          const fid = (entry as any).processingStart - entry.startTime;
          sendToAnalytics({
            name: "FID",
            value: fid,
            rating:
              fid > 300 ? "poor" : fid > 100 ? "needs-improvement" : "good",
          });
        }

        if (
          entry.entryType === "layout-shift" &&
          !(entry as any).hadRecentInput
        ) {
          sendToAnalytics({
            name: "CLS",
            value: (entry as any).value,
            rating:
              (entry as any).value > 0.25
                ? "poor"
                : (entry as any).value > 0.1
                ? "needs-improvement"
                : "good",
          });
        }
      });
    });

    // Observe different entry types
    try {
      observer.observe({
        entryTypes: ["largest-contentful-paint", "first-input", "layout-shift"],
      });
    } catch (e) {
      // Fallback for browsers that don't support all entry types
      console.warn("Some performance metrics not supported:", e);
    }

    // Monitor resource loading performance
    const resourceObserver = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.duration > 1000) {
          console.warn("Slow resource:", entry.name, entry.duration + "ms");
        }
      });
    });

    try {
      resourceObserver.observe({ entryTypes: ["resource"] });
    } catch (e) {
      console.warn("Resource monitoring not supported:", e);
    }

    return () => {
      observer.disconnect();
      resourceObserver?.disconnect();
    };
  }, []);

  return null;
};

export default PerformanceMonitor;
