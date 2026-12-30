"use client";

import { useEffect } from "react";

/** Marca no menu a seção visível e posiciona a luz dos cartões sob o cursor. */
export default function Effects() {
  useEffect(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>("header nav a")];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const link = links.find((a) => a.hash === `#${entry.target.id}`);
          if (entry.isIntersecting) link?.setAttribute("aria-current", "location");
          else link?.removeAttribute("aria-current");
        }
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    for (const link of links) {
      const section = document.getElementById(link.hash.slice(1));
      if (section) observer.observe(section);
    }

    const moveLight = (event: PointerEvent) => {
      const card = (event.target as Element).closest<HTMLElement>(".card");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - box.left}px`);
      card.style.setProperty("--y", `${event.clientY - box.top}px`);
    };
    document.addEventListener("pointermove", moveLight, { passive: true });

    return () => {
      observer.disconnect();
      document.removeEventListener("pointermove", moveLight);
    };
  }, []);

  return null;
}
