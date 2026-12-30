"use client";

import { useEffect } from "react";

/** Replie la première question de la FAQ sous 1 024 px, une fois au chargement. */
export default function FaqMobileClosed() {
  useEffect(() => {
    if (!matchMedia("(max-width: 1023px)").matches) return;
    document.querySelector("#faq-liste > details[open]")?.removeAttribute("open");
  }, []);
  return null;
}
