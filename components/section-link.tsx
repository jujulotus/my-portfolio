"use client";

import type { ComponentProps } from "react";

export function SectionLink({ onClick, ...props }: ComponentProps<"a">) {
  return (
    <a
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const href = event.currentTarget.getAttribute("href");
        if (!href?.startsWith("#")) return;
        const target = document.getElementById(href.slice(1));
        if (!target) return;

        event.preventDefault();
        // Preserve keyboard navigation, including the skip-to-content link.
        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1");
          target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
        }
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start" });
      }}
    />
  );
}
