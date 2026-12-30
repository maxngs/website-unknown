// ============================================================
// Blocs des fiches de poste (Figma 351:3366, 351:4314, 351:3892).
// ============================================================
import CopyButton from "../CopyButton";
import { cx } from "../ui";
import { Inline, MONO } from "../mag/Rendu";
import type { Fiche, FamilleTone, ModelRow } from "@/lib/site/fiches";
import { takeTable } from "@/lib/site/contenu";

export const TONES: Record<FamilleTone, { text: string; tile: string }> = {
  atlantic: { text: "text-atlantic", tile: "bg-accent text-atlantic" },
  violet: { text: "text-violet", tile: "bg-lilac text-violet" },
  positive: { text: "text-positive", tile: "bg-positive-bg text-positive" },
  warm: { text: "text-warm", tile: "bg-warm-bg text-warm" },
};

/** Règle graduée décorative. `filled` : part colorée, de 0 à 100. */
export function Regle({ filled = 0, className }: { filled?: number; className?: string }) {
  const n = 36;
  return (
    <svg aria-hidden="true" viewBox="0 0 252 12" className={cx("block h-3 w-full max-w-[320px]", className)} preserveAspectRatio="xMinYMax meet">
      {Array.from({ length: n + 1 }, (_, i) => (
        <rect key={i} x={i * 6.9} y={i % 9 === 0 ? 0 : 5} width="1" height={i % 9 === 0 ? 12 : 7} className={(i / n) * 100 <= filled && filled > 0 ? "fill-current" : "fill-[#cfd8df]"} />
      ))}
    </svg>
  );
}

const field = (rows: ModelRow[], label: string) => rows.find((r) => r.label === label);

/** Document du hero : l'aperçu du modèle, avec les 2 boutons. */
export function DocumentModele({ fiche }: { fiche: Fiche }) {
  const lines = [
    ["Rattachement", "Rattachement"],
    ["Missions", "Missions principales"],
    ["Compétences", "Compétences techniques"],
    ["Soft skills", "Soft skills clés"],
    ["Conditions", "Conditions"],
  ].flatMap(([label, key]) => {
    const row = field(fiche.rows, key);
    return row ? [{ label, value: row.items.join(" · ") }] : [];
  });
  return (
    <div className="relative">
      <span aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-8 rotate-[4deg] rounded-[20px] bg-sky max-lg:hidden" />
      <div className="relative rounded-[20px] border border-line bg-white p-5 shadow-[0_20px_48px_rgb(15_46_77/0.1)] lg:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className={cx(MONO, "text-atlantic")}>Modèle à copier</p>
          <p className="font-mono text-[11px] leading-4 text-faint max-sm:hidden">.docx · texte</p>
        </div>
        <p className="mt-2 text-[20px] leading-7 font-semibold text-text lg:text-[22px]">
          <Inline text={field(fiche.rows, "Intitulé")?.items[0] ?? fiche.name} />
        </p>
        <dl className="mt-3">
          {lines.map((l) => (
            <div key={l.label} className={cx("grid gap-x-2 border-t border-line py-2.5 sm:grid-cols-[110px_minmax(0,1fr)]", /Compétences|Soft/.test(l.label) && "max-sm:hidden")}>
              <dt className="font-mono text-[11px] leading-5 text-faint">{l.label}</dt>
              <dd className="line-clamp-2 text-[14.5px] leading-5 text-text">
                <Inline text={l.value} />
              </dd>
            </div>
          ))}
        </dl>
        <Boutons fiche={fiche} />
      </div>
    </div>
  );
}

function Boutons({ fiche }: { fiche: Fiche }) {
  return (
    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
      <CopyButton modele text={fiche.model} label="Copier le modèle" done="Modèle copié ✓" className="btn min-h-11 cursor-pointer bg-text !px-3.5 !py-3 !text-[14px] text-white hover:bg-night" />
      <a href={`${fiche.href}/${fiche.docx}`} download className="btn btn-quiet min-h-11 !px-3.5 !py-3 !text-[14px] text-text">
        <span aria-hidden="true">↓</span> Télécharger en .docx
      </a>
    </div>
  );
}

/** Modèle complet, en tableau. */
export function ModeleComplet({ fiche }: { fiche: Fiche }) {
  return (
    <div className="mt-5 overflow-hidden rounded-[18px] border border-line">
      <div className="flex items-center justify-between gap-3 bg-soft px-4 py-2.5 lg:px-[22px]">
        <p className="min-w-0 truncate font-mono text-[11.5px] leading-4 text-muted">{fiche.docx}</p>
        <CopyButton modele text={fiche.model} label="Copier" className="hit btn min-h-9 shrink-0 cursor-pointer !gap-1.5 bg-text !px-3.5 !py-1.5 !text-[13px] text-white hover:bg-night" />
      </div>
      <dl>
        {fiche.rows.map((r) => (
          <div key={r.label} className="grid gap-x-5 gap-y-1 border-t border-line px-4 py-3.5 sm:grid-cols-[180px_minmax(0,1fr)] lg:px-[22px]">
            <dt className="text-[15px] leading-6 font-semibold text-text">{r.label}</dt>
            <dd className="text-[15px] leading-[1.55] text-text">
              {r.kind === "text" ? (
                <Inline text={r.items.join(" ")} />
              ) : r.kind === "ordered" ? (
                <ol className="list-decimal pl-5 marker:font-mono marker:text-[13px] marker:text-atlantic">
                  {r.items.map((i) => <li key={i}><Inline text={i} /></li>)}
                </ol>
              ) : (
                <ul className="list-disc pl-5 marker:text-culture">
                  {r.items.map((i) => <li key={i}><Inline text={i} /></li>)}
                </ul>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Tableau « Type / Exemples / Statut » : le requis d'un côté, vos critères de l'autre. */
export function Competences({ table }: { table: NonNullable<ReturnType<typeof takeTable>> }) {
  const [requis, ...autres] = table.rows;
  return (
    <div className="mt-5 grid gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <section aria-label="Ce qui est requis" className="rounded-[20px] bg-positive-bg p-5 lg:p-6">
        <h3 className={cx(MONO, "text-positive")}>Ce qui est requis</h3>
        <p className="mt-3 text-[15px] leading-5 font-semibold text-text"><Inline text={requis[0]} /></p>
        <p className="mt-1.5 text-[16px] leading-[1.5] text-text"><Inline text={requis[1]} /></p>
        <p className="mt-2.5 text-[14px] leading-5 text-positive"><Inline text={requis[2]} /></p>
      </section>
      <section aria-label="Ce qui fait la différence" className="rounded-[20px] bg-lilac p-5 lg:p-6">
        <h3 className={cx(MONO, "text-violet")}>Ce qui fait la différence</h3>
        <dl className="mt-3 flex flex-col gap-3.5">
          {autres.map((r) => (
            <div key={r[0]}>
              <dt className="text-[15px] leading-5 font-semibold text-text"><Inline text={r[0]} /></dt>
              <dd className="mt-1 text-[15px] leading-[1.5] text-text"><Inline text={r[1]} /></dd>
              <dd className="mt-0.5 text-[14px] leading-5 text-violet"><Inline text={r[2]} /></dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

/** Les 10 questions : tableau en desktop, cartes en mobile. */
export function Questions({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="mt-5 md:overflow-hidden md:rounded-[18px] md:border md:border-line">
      <table role="table" className="w-full border-collapse text-left max-md:block">
        <thead role="rowgroup" className="bg-soft max-md:sr-only">
          <tr role="row" className="font-mono text-[10.5px] leading-4 tracking-[0.05em] text-muted uppercase">
            <th role="columnheader" scope="col" className="w-14 py-3 pl-[22px] font-medium"><span aria-hidden="true">#</span><span className="sr-only">Numéro</span></th>
            <th role="columnheader" scope="col" className="px-3 py-3 font-medium">{head[0]}</th>
            <th role="columnheader" scope="col" className="w-[36%] py-3 pr-[22px] pl-3 font-medium">{head[1]}</th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-md:flex max-md:flex-col max-md:gap-2.5">
          {rows.map((r, i) => (
            <tr key={i} role="row" className="border-line max-md:flex max-md:flex-col max-md:gap-1 max-md:rounded-[16px] max-md:border max-md:p-4 md:border-t">
              <td role="cell" className="font-mono text-[12px] leading-5 text-atlantic md:py-3.5 md:pl-[22px] md:align-top">{String(i + 1).padStart(2, "0")}</td>
              <td role="cell" className="text-[15.5px] leading-[1.45] font-medium text-text md:px-3 md:py-3.5 md:align-top"><Inline text={r[0]} /></td>
              <td role="cell" className="text-[14.5px] leading-[1.45] text-muted md:py-3.5 md:pr-[22px] md:pl-3 md:align-top">
                <span aria-hidden="true" className="md:hidden">{head[1]}&nbsp;: </span>
                <Inline text={r[1]} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
