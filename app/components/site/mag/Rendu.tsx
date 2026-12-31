// ============================================================
// Rendu des contenus MDX (articles, fiches, glossaire) : texte, tableaux,
// blocs à copier, « Ce que fait Hiry », sources. Composants serveur.
// Les textes viennent des fichiers, sans modification.
// ============================================================
import { MDXRemote } from "next-mdx-remote/rsc";
import type { ReactNode } from "react";
import remarkGfm from "remark-gfm";
import { contentHref, slugify, splitBlocks, takeLastLink } from "@/lib/site/contenu";
import { frTypo } from "@/lib/site/typo";
import CopyButton from "../CopyButton";
import ProfilePreview from "../ProfilePreview";
import { cx, SmartLink } from "../ui";

export const MONO = "font-mono text-[11px] leading-[15px] font-medium tracking-[0.06em] uppercase";

/** Lien d'un contenu : adresse de la refonte, nouvel onglet pour les sites externes. */
export function ContentLink({ href = "", children, className }: { href?: string; children?: ReactNode; className?: string }) {
  const to = contentHref(href);
  const external = /^https?:/.test(to);
  return (
    <SmartLink
      href={to}
      className={cx("text-atlantic link-underline hover:no-underline", className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external && <span className="sr-only"> (nouvel onglet)</span>}
    </SmartLink>
  );
}

const TOKEN = /\*\*([\s\S]+?)\*\*|\*([^*\s][^*]*?)\*|\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`/;

/** Markdown en ligne (gras, italique, liens) d'une cellule, d'un point de liste, d'un chapeau. */
export function Inline({ text }: { text: string }): ReactNode {
  const m = text.match(TOKEN);
  if (!m || m.index === undefined) return frTypo(text);
  const [all, bold, italic, label, href, code] = m;
  return (
    <>
      {frTypo(text.slice(0, m.index))}
      {bold ? (
        <strong className="font-semibold">
          <Inline text={bold} />
        </strong>
      ) : italic ? (
        <em>
          <Inline text={italic} />
        </em>
      ) : label ? (
        <ContentLink href={href}>
          <Inline text={label} />
        </ContentLink>
      ) : (
        <code className="font-mono text-[0.92em]">{code}</code>
      )}
      <Inline text={text.slice(m.index + all.length)} />
    </>
  );
}

interface Node {
  type: string;
  value?: string;
  children?: Node[];
}
/** Espaces insécables dans les textes du MDX (jamais dans le code). */
export function remarkTypo() {
  const walk = (n: Node) => {
    if (n.type === "text" && n.value) n.value = frTypo(n.value);
    n.children?.forEach(walk);
  };
  return walk;
}

export function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node)
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  return "";
}

const components = {
  a: ContentLink,
  p: ({ children }: { children?: ReactNode }) => <p className="mt-4 first:mt-0">{children}</p>,
  h3: ({ children }: { children?: ReactNode }) => (
    <h3 id={slugify(textOf(children))} className="mt-8 text-[19px] leading-[26px] font-semibold text-text first:mt-0 lg:text-[21px] lg:leading-7">
      {children}
    </h3>
  ),
  h4: ({ children }: { children?: ReactNode }) => <h4 className="mt-6 font-semibold text-text">{children}</h4>,
  strong: ({ children }: { children?: ReactNode }) => <strong className="font-semibold">{children}</strong>,
  ul: ({ children }: { children?: ReactNode }) => (
    <ul className="mt-4 flex flex-col gap-2 first:mt-0 [&>li]:relative [&>li]:pl-5 [&>li]:before:absolute [&>li]:before:top-[0.72em] [&>li]:before:left-0 [&>li]:before:size-[7px] [&>li]:before:rounded-full [&>li]:before:bg-culture [&>li]:before:content-['']">
      {children}
    </ul>
  ),
  ol: ({ children, start }: { children?: ReactNode; start?: number }) => (
    <ol start={start} className="mt-4 flex list-decimal flex-col gap-2 pl-6 marker:font-mono marker:text-[0.85em] marker:text-atlantic first:mt-0">
      {children}
    </ol>
  ),
  blockquote: ({ children }: { children?: ReactNode }) => (
    <blockquote className="mt-6 rounded-[18px] border border-line bg-white p-5 lg:p-6">
      <div className="border-l-[3px] border-culture pl-4 font-medium">{children}</div>
    </blockquote>
  ),
  hr: () => <hr className="mt-8 border-line" />,
};

export function Md({ source }: { source: string }) {
  return (
    <MDXRemote source={source} components={components} options={{ mdxOptions: { remarkPlugins: [remarkGfm, remarkTypo] } }} />
  );
}

/**
 * Tableau : en-tête gris, dernière colonne en bleu. En mobile, chaque ligne
 * devient une fiche ; le nom de la colonne est rappelé devant la valeur.
 */
export function DataTable({ head, rows, label }: { head: string[]; rows: string[][]; label?: string }) {
  const last = head.length - 1;
  // Colonne de numéros : en mobile, le numéro passe devant le titre de la fiche.
  const numbered = head.length > 2 && rows.every((r) => /^\d+$/.test(r[0]));
  const titleCol = numbered ? 1 : 0;
  return (
    <div className="mt-6 overflow-hidden rounded-[16px] border border-line first:mt-0">
      <table role="table" aria-label={label} className="w-full border-collapse text-left break-words max-md:block">
        <thead role="rowgroup" className="bg-soft max-md:sr-only">
          <tr role="row">
            {head.map((h, i) => (
              <th key={i} role="columnheader" scope="col" className="px-4 py-3 font-mono text-[10.5px] leading-4 font-medium tracking-[0.05em] text-muted uppercase first:pl-5 last:pr-5">
                <Inline text={h} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-md:block">
          {rows.map((r, y) => (
            <tr key={y} role="row" className="border-t border-line max-md:flex max-md:flex-col max-md:gap-1 max-md:px-4 max-md:py-3.5 max-md:first:border-t-0">
              {r.map((c, x) => (
                <td
                  key={x}
                  role="cell"
                  className={cx(
                    "text-[14.5px] leading-[21px] md:px-4 md:py-3 md:align-top md:first:pl-5 md:last:pr-5",
                    x <= titleCol ? "font-medium text-text max-md:text-[15px] max-md:font-semibold" : x === last ? "text-atlantic" : "text-slate",
                    (!c || x < titleCol) && "max-md:hidden",
                  )}
                >
                  {numbered && x === 1 && <span className="md:hidden">{r[0]}. </span>}
                  {x > titleCol && head[x] && (
                    <span aria-hidden="true" className="text-muted md:hidden">
                      <Inline text={`${head[x]} : `} />
                    </span>
                  )}
                  <Inline text={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Encadré « Ce que fait Hiry ». */
export function HiryBlock({ source, className }: { source: string; className?: string }) {
  const { text, link } = takeLastLink(source);
  return (
    <aside
      aria-label="Ce que fait Hiry"
      className={cx("on-night mt-6 flex items-center gap-[22px] rounded-[20px] bg-[linear-gradient(156deg,#0f4b70,#0b2433)] p-[22px] text-white lg:p-6", className)}
    >
      <div className="min-w-0 flex-1">
        <p className={cx(MONO, "text-sky")}>Ce que fait Hiry</p>
        <div className="mt-2.5 text-[15.5px] leading-[1.6] [&_a]:!text-sky">
          <Inline text={text} />
        </div>
        {link && (
          <SmartLink href={link.href} className="hit mt-2.5 inline-block text-[15px] leading-6 font-medium text-sky hover:underline">
            {link.label} <span aria-hidden="true">→</span>
          </SmartLink>
        )}
      </div>
      <ProfilePreview className="w-[190px] shrink-0 max-md:hidden" />
    </aside>
  );
}

/** Texte à copier (exemple de CV). */
function CodeBlock({ code }: { code: string }) {
  return (
    <div className="mt-6 overflow-hidden rounded-[18px] border border-line">
      <div className="flex items-center justify-between gap-3 bg-soft px-5 py-2.5">
        <p className={cx(MONO, "text-muted")}>Modèle à copier</p>
        <CopyButton modele text={code} label="Copier" className="hit btn min-h-9 cursor-pointer !gap-1.5 bg-text !px-3.5 !py-1.5 !text-[13px] text-white hover:bg-night" />
      </div>
      <pre className="px-5 py-4 font-sans text-[15px] leading-[1.6] whitespace-pre-wrap text-text [overflow-wrap:anywhere]">{code}</pre>
    </div>
  );
}

/** Corps d'une partie. */
export function Body({ source }: { source: string }) {
  const blocks = splitBlocks(source).map((b, i) => {
    if (b.type === "hiry") return <HiryBlock key={i} source={b.source} />;
    if (b.type === "table") return <DataTable key={i} head={b.head} rows={b.rows} />;
    if (b.type === "code") return <CodeBlock key={i} code={b.code} />;
    return (
      <div key={i} className="mt-4 first:mt-0">
        <Md source={b.source} />
      </div>
    );
  });
  return <div>{blocks}</div>;
}

export const READING = "text-[16.5px] leading-[1.75] text-text lg:text-[17.5px] [overflow-wrap:anywhere]";
export const H2 = "text-[23px] leading-[1.25] font-semibold tracking-[-0.01em] text-text lg:text-[28px] [overflow-wrap:anywhere]";

export function SourcesBox({ source }: { source: string }) {
  return (
    <section aria-labelledby="sources" className="rounded-[16px] bg-soft px-5 py-[18px] text-[14.5px] leading-[1.6] [overflow-wrap:anywhere]">
      <h2 id="sources" className={cx(MONO, "mb-2.5 text-muted")}>
        Sources
      </h2>
      <Md source={source} />
    </section>
  );
}

/** Questions fréquentes en accordéon, dans la colonne de lecture. */
export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="mt-3">
      {items.map((q, i) => (
        <details key={q.question} open={i === 0} className="border-b border-line">
          <summary className="flex items-start justify-between gap-6 py-5">
            <h3 className="text-[17px] leading-[1.4] font-medium text-text lg:text-[18px]">{frTypo(q.question)}</h3>
            <span aria-hidden="true" className="acc-plus text-[22px] leading-6 text-atlantic">+</span>
            <span aria-hidden="true" className="acc-minus text-[22px] leading-6 text-atlantic">−</span>
          </summary>
          <p className="-mt-1 pb-5 text-[16px] leading-[1.65] text-muted">
            <Inline text={q.answer} />
          </p>
        </details>
      ))}
    </div>
  );
}
