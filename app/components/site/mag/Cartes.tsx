// ============================================================
// Cartes et couvertures du Mag (Figma 497:12253, 497:12335, 497:12020).
// ============================================================
import NextLink from "next/link";
import { coverKeyword, getMagSilo, postTheme, signature } from "@/lib/site/mag";
import { frTypo } from "@/lib/site/typo";
import type { BlogPostMeta } from "@/lib/blog";
import { cx } from "../ui";

const isCandidat = (silo: string) => silo === "candidats";

export const siloGradient = (silo: string) =>
  isCandidat(silo)
    ? "bg-[linear-gradient(146deg,#5b47b8_0%,#ffb28c_71%)]"
    : silo === "etudes"
      ? "bg-[linear-gradient(146deg,#071e2e_0%,#0f4b70_100%)]"
      : "bg-[linear-gradient(146deg,#0f4b70_0%,#2b9ac9_71%)]";

type Size = "thumb" | "card" | "big" | "page";

/** Couverture dessinée : dégradé, 3 cercles, règle, mot-clé. Décorative, le titre suit. */
export function Cover({ post, size = "card", className }: { post: BlogPostMeta; size?: Size; className?: string }) {
  const large = size === "big" || size === "page";
  return (
    <div aria-hidden="true" className={cx("relative overflow-hidden text-white", siloGradient(post.silo), className)}>
      {[130, 90, 50].map((d) => (
        <span
          key={d}
          className="absolute top-1/2 left-[88%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25"
          style={{ height: `${d}%` }}
        />
      ))}
      <span
        className="absolute inset-x-0 bottom-0 h-[5%] opacity-40"
        style={{ backgroundImage: "repeating-linear-gradient(90deg,#fff 0 1px,transparent 1px 7px)" }}
      />
      <span
        className="absolute inset-x-0 bottom-0 h-[9%] opacity-50"
        style={{ backgroundImage: "repeating-linear-gradient(90deg,#fff 0 1px,transparent 1px 70px)" }}
      />
      <div
        className={cx(
          "absolute inset-0 flex flex-col",
          size === "thumb" ? "justify-end p-2 pb-4" : large ? "justify-between p-5 pb-9 lg:p-8 lg:pb-[52px]" : "justify-between p-[18px] pb-8",
        )}
      >
        {size !== "thumb" && (
          <p className={cx("font-mono tracking-[0.08em] uppercase opacity-85", large ? "text-[9.5px] leading-4 lg:text-[13px]" : "text-[9px] leading-3")}>
            Le Mag · {getMagSilo(post.silo)?.name}
          </p>
        )}
        <p
          className={cx(
            "font-semibold tracking-[-0.01em]",
            size === "thumb" ? "text-[12px] leading-[1.15] tracking-[-0.02em]" : large ? "max-w-[70%] text-[26px] leading-[1.04] lg:text-[44px]" : "max-w-[80%] text-[23px] leading-[1.04]",
          )}
        >
          {coverKeyword(post)}
        </p>
      </div>
    </div>
  );
}

export function SiloTag({ silo, children, dot = false }: { silo: string; children: string; dot?: boolean }) {
  return (
    <span
      className={cx(
        "inline-flex w-fit items-center gap-1.5 rounded-pill px-2 py-0.5 font-mono text-[10px] leading-4 tracking-[0.06em] uppercase",
        isCandidat(silo) ? "bg-lilac text-violet" : "bg-accent text-atlantic",
      )}
    >
      {dot && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

const label = (post: BlogPostMeta, theme?: boolean) =>
  (theme && postTheme(post)) || (getMagSilo(post.silo)?.name ?? "");

function Meta({ post, short = false }: { post: BlogPostMeta; short?: boolean }) {
  return (
    <span className="font-mono text-[11px] leading-4 text-faint">
      {signature(post).name} · {post.readingTimeMin}&nbsp;min<span className={short ? "max-sm:hidden" : undefined}> de lecture</span>
    </span>
  );
}

const SHELL = "group relative min-w-0 border border-line bg-white transition-colors hover:border-atlantic";
const TITLE = "font-semibold text-text transition-colors after:absolute after:inset-0 after:rounded-[inherit] group-hover:text-atlantic";

/** Carte d'article. En mobile : une ligne avec vignette carrée. */
export function ArticleCard({
  post,
  theme,
  as: Title = "h3",
  side = false,
}: {
  post: BlogPostMeta;
  /** Étiquette = sous-thème plutôt que rubrique. */
  theme?: boolean;
  as?: "h2" | "h3";
  /** Carte secondaire de « À la une » : couverture moins haute. */
  side?: boolean;
}) {
  return (
    <article className={cx(SHELL, "flex h-full overflow-hidden rounded-[22px] max-sm:items-center max-sm:gap-3.5 max-sm:p-2.5 sm:flex-col")}>
      <Cover post={post} size="thumb" className="size-24 shrink-0 rounded-[14px] sm:hidden" />
      <Cover post={post} className={cx("shrink-0 max-sm:hidden", side ? "h-[150px]" : "h-[200px]")} />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:gap-2.5 sm:px-[22px] sm:pt-5 sm:pb-[22px]">
        <SiloTag silo={post.silo}>{label(post, theme)}</SiloTag>
        <Title className={cx("text-[15px] leading-[1.3] sm:leading-[1.35]", side ? "sm:text-[19px]" : "sm:text-[18px]")}>
          <NextLink href={`/fr${post.href}`} className={TITLE}>
            {frTypo(post.title)}
          </NextLink>
        </Title>
        <p className="mt-auto leading-4">
          <Meta post={post} short />
        </p>
      </div>
    </article>
  );
}

/** Grande carte « À la une ». */
export function BigCard({ post, theme }: { post: BlogPostMeta; theme?: boolean }) {
  return (
    <article className={cx(SHELL, "flex h-full flex-col overflow-hidden rounded-[22px] shadow-[0_20px_48px_rgb(15_46_77/0.08)] lg:rounded-[28px]")}>
      <Cover post={post} size="big" className="h-[190px] shrink-0 sm:h-[300px] lg:h-[360px]" />
      <div className="flex flex-1 flex-col gap-2.5 px-[18px] pt-4 pb-5 lg:gap-3 lg:px-8 lg:pt-7 lg:pb-8">
        <SiloTag silo={post.silo}>{label(post, theme)}</SiloTag>
        <h3 className="text-[22px] leading-[1.22] tracking-[-0.01em] lg:text-[32px] lg:leading-[1.18]">
          <NextLink href={`/fr${post.href}`} className={TITLE}>
            {frTypo(post.title)}
          </NextLink>
        </h3>
        <p className="text-[16.5px] leading-[1.6] text-muted max-lg:hidden">{frTypo(post.description)}</p>
        <p className="mt-auto leading-4">
          <Meta post={post} />
        </p>
      </div>
    </article>
  );
}

/** « À la une » : 1 grande carte, 2 cartes. */
export function Une({ posts, title, theme }: { posts: BlogPostMeta[]; title: string; theme?: boolean }) {
  const [first, ...rest] = posts;
  if (!first) return null;
  return (
    <section className="wrap relative z-[1]" aria-labelledby="une-titre">
      <h2 id="une-titre" className="t-eyebrow text-atlantic">
        {title}
      </h2>
      <div className="mt-4 grid gap-3 sm:gap-6 lg:mt-7 lg:grid-cols-[minmax(0,740fr)_minmax(0,436fr)]">
        <BigCard post={first} theme={theme} />
        <div className="grid min-w-0 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-1">
          {rest.map((p) => (
            <ArticleCard key={p.slug} post={p} theme={theme} side />
          ))}
        </div>
      </div>
    </section>
  );
}
