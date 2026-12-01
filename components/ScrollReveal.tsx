"use client";

// Scroll-triggered text animation: text fades and slides in when it enters the
// viewport, then resets once it leaves so the reveal plays again on every pass.
// Only runs in the public site (the admin console keeps its dense layout).
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const EXCLUDED_PREFIXES = ["/admin"];
const TEXT_SELECTOR = "h1, h2, h3, h4, h5, h6, p, li, blockquote, figcaption, dt, dd";
const SKIP_ANCESTORS = "nav, header, footer, form, table, [role='dialog'], [data-no-reveal]";

export default function ScrollReveal() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    if (EXCLUDED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    const root = document.querySelector("main");
    if (!root) return;

    const viewportHeight = window.innerHeight;
    const targets: HTMLElement[] = [];

    root.querySelectorAll<HTMLElement>(TEXT_SELECTOR).forEach((el) => {
      if (el.closest(SKIP_ANCESTORS)) return;
      // Animate only the outermost text block; nested blocks ride along with it.
      const parent = el.parentElement;
      if (parent && parent.closest(TEXT_SELECTOR)) return;
      if ((el.textContent || "").trim().length < 2) return;
      targets.push(el);
    });

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entering: IntersectionObserverEntry[] = [];

        for (const entry of entries) {
          const el = entry.target as HTMLElement;

          if (!entry.isIntersecting) {
            // Snap back to the hidden state while off-screen so the next pass
            // animates again instead of fading out in front of the reader.
            if (!el.classList.contains("is-revealed")) continue;
            el.style.transition = "none";
            el.style.transitionDelay = "0ms";
            el.classList.remove("is-revealed");
            void el.offsetHeight;
            el.style.transition = "";
            continue;
          }

          if (entry.intersectionRatio < 0.12) continue;
          if (el.classList.contains("is-revealed")) continue;
          entering.push(entry);
        }

        if (entering.length === 0) return;
        entering.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        entering.forEach((entry, index) => {
          const el = entry.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(index * 55, 330)}ms`;
          el.classList.add("is-revealed");
        });
      },
      { threshold: [0, 0.12], rootMargin: "0px 0px -8% 0px" }
    );

    for (const el of targets) {
      el.classList.add("scroll-reveal");
      const rect = el.getBoundingClientRect();
      // Text already on screen at load stays put; it animates on later passes.
      if (rect.top < viewportHeight && rect.bottom > 0) {
        el.classList.add("is-revealed");
      } else {
        el.classList.remove("is-revealed");
      }
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
