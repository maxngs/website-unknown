// ============================================================
// Aperçus produit des cartes (exemples fictifs), textes des maquettes.
// Tous sont posés dans un conteneur aria-hidden (voir Bento).
// ============================================================
import type { ReactNode } from "react";
import { cx } from "../ui";
import { Avatar, Bar, Mini, Pill, Score, Tick, type Person } from "./ui";

const mono = "font-mono font-medium uppercase tracking-[0.06em]";

/** Barres d'onde de voix, hauteurs fixes. */
export function Wave({ n, h, className, bar = 2.5, gap = 3.5 }: { n: number; h: number; className?: string; bar?: number; gap?: number }) {
  return (
    <span className="flex items-center" style={{ height: h, gap }}>
      {Array.from({ length: n }, (_, i) => {
        const k = 0.22 + 0.78 * Math.abs(Math.sin(i * 0.9)) * (0.55 + 0.45 * Math.sin(i * 0.37 + 1));
        return <span key={i} className={cx("shrink-0 rounded-full", className)} style={{ width: bar, height: Math.round(k * h) }} />;
      })}
    </span>
  );
}

// ── Hub ──────────────────────────────────────────────────────

export function OffrePreview() {
  return (
    <>
      <Mini className="p-3.5">
        <p className="text-[14px] leading-[18px] font-semibold text-text">Commercial grands comptes</p>
        <p className="mt-1.5 text-[12px] leading-[15px] text-muted">CDI · Paris · Hybride</p>
        <Bar w="93%" className="mt-1.5" />
      </Mini>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {["✓ France Travail", "✓ Welcome to the Jungle", "✓ APEC", "+ d'autres jobboards"].map((c) => (
          <Pill key={c} tone="white" className="!px-2 !py-1 !text-[11.5px] !leading-[14px]">{c}</Pill>
        ))}
        <Pill tone="soft" className="!bg-[#edf0f3] !px-2 !py-1 !text-[11.5px] !leading-[14px]">Site carrières · bientôt</Pill>
      </div>
    </>
  );
}

export function SiteCarrieresPreview() {
  return (
    <Mini className="flex-1 overflow-hidden">
      <div className="flex items-center gap-1.5 bg-soft px-2.5 py-2">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span key={c} className="size-[7px] rounded-full" style={{ background: c }} />
        ))}
        <span className="truncate text-[11px] leading-[13px] text-muted">votre-entreprise.fr/carrieres</span>
      </div>
      <div className="p-3">
        <p className="flex items-center gap-2 text-[13px] leading-[18px] font-semibold text-text">
          <span className="size-[18px] rounded-[5px] bg-violet" />
          Rejoignez-nous
        </p>
        <div className="mt-2.5 flex flex-col gap-2">
          {["Commercial grands comptes · Paris", "Chargée de recrutement · Lyon", "Alternant marketing · Nantes"].map((o) => (
            <div key={o} className="flex min-h-[34px] items-center justify-between gap-2 rounded-[8px] bg-soft px-2.5 py-1.5">
              <span className="text-[11px] leading-[14px] text-text">{o}</span>
              <span className="shrink-0 rounded-pill bg-atlantic px-2 py-1 text-[11px] leading-[14px] font-medium text-white">Postuler</span>
            </div>
          ))}
        </div>
      </div>
    </Mini>
  );
}

export function ProfilPreview() {
  return (
    <>
      <p className="flex items-center gap-2 text-[12px] leading-[15px] font-medium text-violet">
        <span className="size-2 rounded-full bg-violet" />
        Échange avec Hiron · 12 min
      </p>
      <div className="my-2 overflow-hidden">
        <Wave n={34} h={32} className="bg-[#9485d2]" />
      </div>
      <Mini className="p-3">
        {[
          ["Réalisation", "Signature d'un compte national"],
          ["Façon de travailler", "Méthodique, point hebdo client"],
          ["Ce que cherche la personne", "Grands comptes, mobilité"],
        ].map(([a, b]) => (
          <div key={a} className="mt-[5px] first:mt-0">
            <p className="text-[10.5px] leading-[13px] text-muted">{a}</p>
            <p className="text-[12px] leading-4 font-medium text-text">{b}</p>
          </div>
        ))}
      </Mini>
    </>
  );
}

function Person({ who, name, score, className }: { who: Person; name: string; score: number; className?: string }) {
  return (
    <div className={cx("flex h-9 items-center gap-2.5 rounded-[10px] bg-white px-2.5", className)}>
      <Avatar who={who} size={22} />
      <span className="text-[13px] leading-4 font-medium text-text">{name}</span>
      <Score value={score} className="ml-auto" />
    </div>
  );
}

/** Ligne de seuil en pointillés. */
export function Seuil({ className }: { className?: string }) {
  return (
    <p className={cx("flex items-center gap-2 font-mono text-[10.5px] leading-4 font-medium whitespace-nowrap text-atlantic", className)}>
      <span className="flex-1 border-t border-dashed border-culture" />
      Seuil 70&nbsp;% · réglable
      <span className="flex-1 border-t border-dashed border-culture" />
    </p>
  );
}

export function MatchingPreview() {
  return (
    <div className="flex flex-col gap-1.5">
      <Person who="camille-r" name="Camille R." score={87} />
      <Person who="julien-m" name="Julien M." score={84} />
      <Person who="sarah-k" name="Sarah K." score={82} />
      <Seuil className="-my-0.5" />
      <Person who="tom-d" name="Tom D." score={64} className="opacity-45" />
    </div>
  );
}

function Step({ title, n, children }: { title: string; n: number; children: ReactNode }) {
  return (
    <div className="min-w-0 flex-1 rounded-[10px] bg-[#edf0f4] p-1.5">
      <p className="flex justify-between gap-1 text-[10.5px] leading-[18px] font-semibold text-text">
        <span className="truncate">{title}</span>
        <span className="font-medium text-muted">{n}</span>
      </p>
      <div className="mt-1 flex flex-col gap-1.5">{children}</div>
    </div>
  );
}

export function SuiviPreview() {
  const card = "rounded-[7px] bg-white p-1.5 text-[11px] leading-[15px] font-medium text-text shadow-[0_3px_8px_rgb(15_46_77/0.08)]";
  return (
    <div className="flex h-full gap-2">
      <Step title="Présélection" n={3}>
        {["Julien M.", "Sarah K."].map((n) => (
          <div key={n} className={card}>
            {n}
            <Bar w="75%" className="mt-1 mb-0.5 !h-[5px]" />
          </div>
        ))}
      </Step>
      <Step title="Entretien" n={2}>
        <div className={card}>
          Camille R.
          <p className="mt-0.5 text-[10.5px] leading-[13px] text-positive">✓ Avis du manager</p>
          <p className="mt-1 text-[10.5px] leading-[13px] font-normal text-muted">Entretien mardi</p>
        </div>
      </Step>
      <Step title="Offre" n={1}>
        <div className={card}>
          Léa B.
          <Bar w="75%" className="mt-1 mb-0.5 !h-[5px]" />
        </div>
      </Step>
    </div>
  );
}

export function VeillePreview() {
  return (
    <div className="flex flex-col gap-2.5">
      {[
        ["91\u00a0% · Commercial grands comptes", ""],
        ["86\u00a0% · Chargée de recrutement", "opacity-55"],
        ["78\u00a0% · Alternant marketing", "opacity-25"],
      ].map(([t, o]) => (
        <Mini key={t} className={cx("flex items-center gap-3 px-3 py-[11px]", o)}>
          <span className="grid size-[34px] shrink-0 place-items-center rounded-[10px] bg-sky-pale text-[15px] text-atlantic">✦</span>
          <span className="min-w-0">
            <span className="block text-[12.5px] leading-[18px] font-semibold text-text">Nouveau profil compatible</span>
            <span className="block truncate text-[11.5px] leading-[15px] text-muted">{t}</span>
          </span>
        </Mini>
      ))}
    </div>
  );
}

// ── Rédaction d'offre et multidiffusion ──────────────────────

export function ImporterPreview() {
  return (
    <Mini className="flex flex-col gap-2.5 p-3.5">
      <div className="flex gap-[3px] rounded-[8px] bg-soft p-[3px] text-center text-[11px] leading-[14px]">
        <span className="flex-1 py-[5px] text-muted">Décrire</span>
        <span className="flex-1 rounded-[6px] bg-white py-[5px] font-semibold text-text shadow-1">Importer</span>
      </div>
      <div className="flex gap-1.5 text-center text-[10px] leading-[13px]">
        {[
          ["PDF", "Fichier PDF"],
          ["Aa", "Texte copié"],
          ["URL", "Lien (URL)"],
        ].map(([a, b]) => (
          <span key={a} className="flex-1 rounded-[8px] bg-sky-pale px-1 py-2 text-text">
            <span className="mb-1 block font-mono font-medium text-atlantic">{a}</span>
            {b}
          </span>
        ))}
      </div>
      <p className="truncate rounded-[8px] bg-positive-bg px-[9px] py-[7px] text-[10.5px] leading-[13px] font-medium text-positive">
        ✓ offre-commercial.pdf importée
      </p>
    </Mini>
  );
}

export function RelirePreview() {
  return (
    <Mini className="flex flex-col gap-2 p-3.5">
      <p className="text-[13px] leading-4 font-semibold text-text">Commercial grands comptes (H/F)</p>
      <p className="text-[11px] leading-[14px] font-semibold text-text">Vos missions</p>
      <p className="rounded-[7px] border border-atlantic bg-sky-pale px-2 py-1.5 text-[11px] leading-[15px] text-text">
        Développer un portefeuille de comptes nationaux|
      </p>
      <Bar w="93%" />
      <Bar w="68%" />
      <p className="text-[11px] leading-[14px] font-semibold text-text">Le profil recherché</p>
      <Bar w="83%" />
    </Mini>
  );
}

export function DiffuserPreview() {
  return (
    <Mini className="flex flex-col gap-[7px] p-3.5 text-[11.5px] leading-[15px] text-text">
      {["France Travail", "Welcome to the Jungle", "APEC"].map((c) => (
        <p key={c} className="flex items-center justify-between">
          {c}
          <span className="rounded-pill bg-positive-bg px-2.5 py-1 text-[10px] font-medium text-positive">✓</span>
        </p>
      ))}
      <p className="rounded-[8px] bg-positive-bg px-2.5 py-1.5 text-[11px] leading-[14px] font-medium text-positive">
        ✓ Publiée · candidatures dans Hiry
      </p>
      {/* Décision 3 : le site carrières n'est jamais coché. */}
      <p className="py-1 text-muted">Site carrières · bientôt</p>
    </Mini>
  );
}

// ── Suivi des candidatures ───────────────────────────────────

export function EtapesPreview() {
  return (
    <Mini className="px-3 py-2.5">
      <p className={cx(mono, "text-[9px] leading-3 text-muted")}>Étapes de l&apos;offre</p>
      <ol className="mt-1.5 flex flex-col gap-1.5 text-[11.5px] leading-4 text-text">
        {["Nouvelles candidatures", "Échange avec Hiron", "Entretien RH", "Entretien manager", "Offre"].map((e, i) => (
          <li
            key={e}
            className={cx(
              "flex items-center gap-2 rounded-[7px] px-2 py-1",
              i === 3 ? "bg-sky-pale font-semibold shadow-[inset_0_0_0_1px_var(--color-atlantic)]" : "bg-soft",
            )}
          >
            <span className="text-[9px] text-faint">⣿</span>
            <span className="font-mono text-[10px] font-medium text-atlantic">{i + 1}</span>
            {e}
          </li>
        ))}
      </ol>
      <p className="mt-1.5 text-[11px] leading-3 font-medium text-atlantic">+ Ajouter une étape</p>
    </Mini>
  );
}

export function AutomatiserPreview() {
  return (
    <Mini className="p-3 text-[11.5px] leading-[15px] text-text">
      <div className="rounded-[8px] bg-soft px-[9px] py-2">
        <p className={cx(mono, "text-[8.5px] leading-[11px] text-muted")}>Quand</p>
        <p className="mt-0.5 font-medium">un candidat passe en «&nbsp;Entretien&nbsp;»</p>
      </div>
      <p className="py-1.5 text-muted">↓</p>
      <div className="rounded-[8px] bg-sky-pale px-[9px] py-2">
        <p className={cx(mono, "text-[8.5px] leading-[11px] text-atlantic")}>Alors</p>
        <p className="mt-1">✉️ {"E-mail «\u00a0Invitation à l'entretien\u00a0»"}</p>
        <p className="mt-1">🔔 Prévenir Marc, manager</p>
      </div>
      <p className="mt-2 w-fit rounded-[7px] bg-positive-bg px-2 py-1 text-[11px] font-medium text-positive">✓ Automatisation active</p>
    </Mini>
  );
}

export function DeciderPreview() {
  return (
    <Mini className="p-3 text-[11.5px] leading-[15px] text-text">
      <div className="rounded-[8px] bg-soft px-[9px] py-2">
        <p className="flex flex-wrap items-center gap-1.5 font-semibold">
          Marc · Manager
          <Pill tone="positive" className="!px-2 !py-0.5 !text-[10.5px]">À rencontrer</Pill>
        </p>
        <p className="mt-1.5 text-[11px] text-slate">Très bon échange sur la prospection.</p>
      </div>
      <ul className="mt-2 flex flex-col gap-1.5 text-[11px] text-slate">
        {[
          ["09:28", "Profil validé par la candidate"],
          ["10:04", "Présélection · par Julie"],
          ["11:15", "Avis de Marc ajouté"],
        ].map(([h, t]) => (
          <li key={h} className="flex gap-2">
            <span className="font-mono text-[10px] font-medium text-atlantic">{h}</span>
            {t}
          </li>
        ))}
      </ul>
    </Mini>
  );
}

// ── Veille de profils ────────────────────────────────────────

export function AlertePreview() {
  return (
    <Mini className="p-3 text-[11px] leading-[15px]">
      <p className="flex items-center justify-between gap-2 text-[13px] font-semibold text-text">
        Nouveau profil compatible
        <Score value={91} />
      </p>
      <p className="mt-1.5 text-muted">Commercial grands comptes</p>
      <ul className="mt-1.5 flex flex-col gap-1.5 text-slate">
        {["Compétences\u00a0: prospection B2B démontrée", "Motivations\u00a0: secteur de l'offre", "Logistique\u00a0: Paris, CDI"].map((r) => (
          <li key={r} className="flex gap-1.5">
            <Tick />
            {r}
          </li>
        ))}
      </ul>
    </Mini>
  );
}

export function VivierPreview() {
  return (
    <Mini className="p-3">
      <p className={cx(mono, "text-[8.5px] leading-[11px] text-muted")}>Nouvelle offre</p>
      <p className="mt-1.5 text-[13px] leading-4 font-semibold text-text">Commercial terrain · Lyon</p>
      <p className="mt-2 rounded-[7px] bg-lilac px-2 py-1 text-[11px] leading-[15px] font-medium text-violet">
        3 candidats de votre vivier compatibles
      </p>
      <ul className="mt-2 flex flex-col gap-[5px]">
        {(
          [
            ["julien-m", "Julien M.", 88],
            ["anais-b", "Anaïs B.", 84],
            ["tom-d", "Tom D.", 81],
          ] as const
        ).map(([who, n, s]) => (
          <li key={n} className="flex items-center gap-2 text-[11.5px] leading-[15px] text-text">
            <Avatar who={who} size={18} />
            {n}
            <Score value={s} className="ml-auto !py-0.5 !text-[10.5px]" />
          </li>
        ))}
      </ul>
    </Mini>
  );
}

export function ReglerPreview() {
  const chip = "!px-2 !py-[3px] !text-[10.5px] !leading-[13px]";
  return (
    <Mini className="p-3">
      <p className={cx(mono, "text-[8.5px] leading-[11px] text-muted")}>Vos veilles</p>
      <div className="mt-2 flex flex-col items-start gap-1">
        {["Commercial grands comptes", "Service marketing · fictive", "Équipe tech · service"].map((v) => (
          <Pill key={v} className={chip}>✓ {v}</Pill>
        ))}
      </div>
      <p className={cx(mono, "mt-2 text-[8.5px] leading-[11px] text-muted")}>Seuil d&apos;alerte</p>
      <p className="mt-1.5 flex items-center gap-2 text-[11.5px] leading-[15px] font-semibold text-text">
        <span className="relative h-1.5 flex-1 rounded-full bg-[#e3e5f0]">
          <span className="absolute inset-y-0 left-0 w-4/5 rounded-full bg-atlantic" />
          <span className="absolute top-1/2 left-4/5 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-atlantic bg-white" />
        </span>
        80&nbsp;%
      </p>
      <div className="mt-2 flex gap-1.5">
        <Pill tone="positive" className={chip}>✓ Dans Hiry</Pill>
        <Pill tone="positive" className={chip}>✓ Par e-mail</Pill>
      </div>
    </Mini>
  );
}
