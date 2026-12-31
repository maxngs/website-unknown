// ============================================================
// Primitives du design system (Figma, page « Design system »).
// Composants serveur : aucun état.
// ============================================================
import NextLink from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Lien interne (next/link) ou externe (<a>), choisi d'après l'adresse. */
export function SmartLink({
  href,
  children,
  ...rest
}: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <NextLink href={href} {...rest}>
      {children}
    </NextLink>
  );
}

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
export { cx };

export type ButtonVariant = "primary" | "secondary" | "quiet" | "night" | "link";

/**
 * Bouton (Figma 3:21) : Primaire, Secondaire, Sur nuit, Lien.
 * « quiet » : la variante à filet gris des maquettes 404 et menu mobile.
 * Un seul bouton Primaire par écran : « Réserver une démo ».
 */
export function Button({
  href,
  variant = "primary",
  children,
  className,
  ...rest
}: Omit<ComponentProps<"a">, "href"> & {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
}) {
  return (
    <SmartLink href={href} className={cx("btn", `btn-${variant}`, className)} {...rest}>
      {children}
      {variant === "link" && (
        <span className="btn-arrow" aria-hidden="true">
          →
        </span>
      )}
    </SmartLink>
  );
}

/** Surtitre mono (Figma 3:31) : Google Sans Code 13/16, +6 %, capitales. */
export function Eyebrow({
  children,
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  className?: string;
  as?: "p" | "span" | "div" | "h2" | "h3";
}) {
  return <Tag className={cx("t-eyebrow text-atlantic", className)}>{children}</Tag>;
}

/**
 * Badge de score (Figma 3:28). Vert réservé au score « compatible »
 * (70 % et plus). Jamais présenté comme une probabilité de réussite.
 */
export function ScoreBadge({
  score,
  label = "compatible",
}: {
  /** Score en pourcentage, de 0 à 100. */
  score: number;
  label?: string;
}) {
  const compatible = score >= 70;
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-pill py-1.5 pr-3 pl-2.5 t-data",
        compatible ? "bg-positive-bg text-positive" : "bg-soft text-muted",
      )}
    >
      <span
        aria-hidden="true"
        className={cx("size-2 rounded-full", compatible ? "bg-positive" : "bg-faint")}
      />
      {score}&nbsp;% {label}
    </span>
  );
}

/** Tag de compétence (Figma 3:29) : compétence démontrée pendant l'échange. */
export function SkillTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-pill border border-line bg-white px-3 py-1.5 t-small text-text">
      {children}
    </span>
  );
}

/**
 * Halo flou (Figma : cercle, opacité 55 %, flou de 80 px). Le parent doit
 * être en position relative et sans overflow hidden : le halo n'est jamais
 * coupé net.
 */
export function Halo({
  color,
  size,
  className,
}: {
  color: "sky" | "peach" | "lavender";
  /** Diamètre en px. */
  size: number;
  /** Position (top/left/right…) en classes utilitaires. */
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cx("halo", `halo-${color}`, className)}
      style={{ width: size, height: size }}
    />
  );
}
