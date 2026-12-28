
"use client";

import { ReactNode, useEffect, useRef } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
};

export default function Reveal({
  children,
  className = "",
}: RevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const selectors = [
      ".inner-heading > *",
      ".inner-section > h2",
      ".inner-section > p",
      ".inner-service",
      ".catalog-card",
      ".detail-layout > img",
      ".detail-layout > div",
      ".story-layout > *",
      ".values-row > div",
      ".expanded-gallery figure",
      ".contact-layout > *",
      ".admin-stat",
      ".admin-panel",
      ".form-card",
      ".cart-row",
      ".summary-card",
      ".intro-copy > *",
      ".intro-visual",
      ".about-copy > *",
      ".about-image",
      ".service-card",
      ".product-card",
      ".section-heading > *",
      ".center-heading > *",
    ];

    const elements = Array.from(
      root.querySelectorAll<HTMLElement>(selectors.join(","))
    );

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    // لا نخفي العناصر إذا كانت الحركة معطلة
    // أو المتصفح لا يدعم IntersectionObserver.
    if (media.matches || !("IntersectionObserver" in window)) {
      elements.forEach((el) => {
        el.classList.add("reveal-visible");
      });
      return;
    }

    elements.forEach((el) => {
      el.classList.add("reveal-element");

      if (
        el.matches(
          "img, figure, .catalog-card, .inner-service, .service-card, .product-card, .intro-visual, .about-image"
        )
      ) {
        el.classList.add("reveal-image");
      }
    });

    const groups = [
      ".inner-service-grid",
      ".catalog-grid",
      ".values-row",
      ".expanded-gallery",
      ".admin-grid",
      ".service-grid",
      ".product-grid",
      ".gallery-grid",
    ];

    groups.forEach((selector) => {
      root.querySelectorAll(selector).forEach((group) => {
        Array.from(group.children).forEach((child, index) => {
          (child as HTMLElement).style.setProperty(
            "--reveal-delay",
            `${Math.min(index * 110, 660)}ms`
          );
        });
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={`reveal-root ${className}`}>
      {children}
    </div>
  );
}
