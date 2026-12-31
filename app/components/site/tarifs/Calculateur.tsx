"use client";

// ============================================================
// Calculateur de retour (Figma 240:411), étendu au coût complet d'un
// recrutement : temps, annonces, outils (décision 20). Tout tient sur un
// écran (décision 22) : curseurs sur 2 colonnes et résultat à droite ; en
// mobile, un onglet par groupe sous le gain. Les formules sont dans
// lib/site/roi.ts (testées). Rendu par le serveur avec les valeurs par défaut.
// ============================================================
import { useState, type CSSProperties, type ReactNode } from "react";
import { ROUTES } from "@/lib/site/navigation";
import { computeRoi, fmtEuro, fmtInt, fmtNet, fmtOne, PRIX_ANNONCE_MOYEN, ROI_DEFAULTS, type RoiInput } from "@/lib/site/roi";
import { Button, cx } from "../ui";

const NB = "\u00a0";

function Curseur({
  id,
  label,
  min,
  max,
  step = 1,
  value,
  shown,
  onChange,
  note,
}: {
  id: string;
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  /** Valeur affichée et lue par les lecteurs d'écran. */
  shown: string;
  onChange: (v: number) => void;
  /** Identifiant de la note qui explique la valeur (sous le calculateur). */
  note?: string;
}) {
  return (
    <div>
      <div className="flex min-h-6 items-center justify-between gap-2">
        <label htmlFor={id} className="min-w-0 text-[14px] leading-[18px] font-medium text-text">
          {label}
        </label>
        <span aria-hidden="true" className="shrink-0 rounded-[7px] bg-accent px-2 py-[3px] font-mono text-[12.5px] leading-[18px] font-medium text-atlantic">
          {shown}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={shown}
        aria-describedby={note}
        onChange={(e) => onChange(Number(e.target.value))}
        // 44 px au doigt (la zone déborde sur les espaces voisins), plus serré à la souris.
        className="range !-my-1.5 md:pointer-fine:!my-0 md:pointer-fine:!h-[26px]"
        style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
      />
    </div>
  );
}

function Barre({ label, total, parts }: { label: string; total: string; parts: [string, number][] }) {
  return (
    <div className="flex items-center gap-2.5 text-[12.5px] leading-4 text-[#b9cfdc]">
      <span className="w-[62px] shrink-0">{label}</span>
      <span aria-hidden="true" className="flex h-2.5 min-w-0 flex-1 overflow-hidden rounded-[6px] bg-white/[0.08]">
        {parts.map(([color, w]) => (
          <span key={color} className="h-full transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${w}%`, background: color }} />
        ))}
      </span>
      <b className="min-w-[44px] shrink-0 text-right font-medium text-white">{total}</b>
    </div>
  );
}

const REDACTION = "#ffc9a3";
const LECTURE = "#7fb8d6";
const APPELS = "#c4f8ff";
const LEGEND = "font-mono text-[11px] leading-[14px] font-medium tracking-[0.04em] uppercase";
const minutes = (m: number) => (m < 60 ? `${m}${NB}min` : `${Math.floor(m / 60)}${NB}h${m % 60 ? `${NB}${String(m % 60).padStart(2, "0")}` : ""}`);

const plus = (n: number) => (n > 0 ? fmtNet(n) : fmtEuro(0));

function Ligne({ label, detail, value }: { label: string; detail: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-[7px]">
      <dt className="min-w-0 text-[13.5px] leading-[17px] text-white">
        {label}
        <span className="block text-[11.5px] leading-[15px] text-[#a3c0d1]">{detail}</span>
      </dt>
      <dd className="shrink-0 text-[16px] leading-5 font-semibold whitespace-nowrap">{value}</dd>
    </div>
  );
}

const GROUPES = ["Recrutements", "Temps", "Dépenses", "Avec Hiry"];

export default function Calculateur() {
  const [v, setV] = useState<RoiInput>(ROI_DEFAULTS);
  // Onglet affiché sous 768 px ; au-delà, tous les groupes sont visibles.
  const [onglet, setOnglet] = useState(0);
  const set = (k: keyof RoiInput) => (n: number) => setV((o) => ({ ...o, [k]: n }));
  const r = computeRoi(v);
  const max = Math.max(r.sans, 1);
  const pct = (h: number) => (h / max) * 100;
  // Un résultat négatif est annoncé comme un coût, pas comme une « économie ».
  const cout = r.net !== null && r.net < 0;
  const netLabel = cout ? "Coût net sur 1 an" : "Économie nette sur 1 an";
  const net = r.net === null ? "Calculé en démo" : cout ? fmtEuro(-r.net) : fmtNet(r.net);
  const gardees = Math.min(v.annoncesHiry, v.annonces);
  const groupe = (i: number, extra?: string) => cx("min-w-0 md:block", onglet !== i && "max-md:hidden", extra);
  const legende = (tone: string) => cx("mb-2.5 max-md:sr-only", LEGEND, tone);

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_336px] xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-5">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="min-w-0 rounded-[24px] border border-line bg-white p-4 shadow-[0_16px_40px_rgb(14_26_36/0.06)] sm:p-5 xl:p-6"
      >
        {/* Mobile : le gain reste au-dessus des curseurs. Répété plus bas, donc masqué aux lecteurs d'écran. */}
        <div aria-hidden="true" className="flex items-center justify-between gap-3 rounded-[16px] bg-sky px-4 py-3 text-atlantic md:hidden">
          <p className="text-[12px] leading-4">
            {netLabel}
            <b className="block text-[25px] leading-8 font-semibold tracking-[-0.01em] whitespace-nowrap">{net}</b>
          </p>
          <p className="text-right text-[12px] leading-4">
            Temps gagné
            <b className="block text-[19px] leading-8 font-semibold whitespace-nowrap">{fmtInt(r.heures)}{NB}h</b>
          </p>
        </div>
        <div role="group" aria-label="Champs à régler" className="my-3 flex rounded-pill bg-soft p-[3px] md:hidden">
          {GROUPES.map((g, i) => (
            <button
              key={g}
              type="button"
              aria-pressed={onglet === i}
              onClick={() => setOnglet(i)}
              className={cx(
                "min-h-11 flex-auto rounded-pill px-1 text-[12px] leading-4 font-medium min-[360px]:text-[12.5px]",
                onglet === i ? "bg-white text-atlantic shadow-1" : "text-muted",
              )}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="grid gap-x-7 md:grid-cols-2 xl:gap-x-9">
          <div className="flex min-w-0 flex-col md:gap-4">
            <fieldset className={groupe(0)}>
              <legend className={legende("text-muted")}>Vos recrutements</legend>
              <div className="flex flex-col gap-1.5">
                <Curseur id="roi-postes" label="Postes à pourvoir par an" min={1} max={60} value={v.postes} shown={`${v.postes}${NB}poste${v.postes > 1 ? "s" : ""}`} onChange={set("postes")} />
                <Curseur
                  id="roi-offres"
                  label="Offres actives en même temps"
                  min={1}
                  max={11}
                  value={v.offres}
                  shown={v.offres > 10 ? `plus de${NB}10` : `${v.offres}${NB}offre${v.offres > 1 ? "s" : ""}`}
                  onChange={set("offres")}
                />
                <Curseur id="roi-candidatures" label="Candidatures reçues par poste" min={10} max={400} step={10} value={v.candidatures} shown={String(v.candidatures)} onChange={set("candidatures")} />
              </div>
            </fieldset>
            <fieldset className={groupe(1)}>
              <legend className={legende("text-muted")}>Votre temps aujourd&apos;hui</legend>
              <div className="flex flex-col gap-1.5">
                <Curseur id="roi-redaction" label="Rédaction et mise en ligne d'une offre" min={0} max={240} step={15} value={v.redaction} shown={minutes(v.redaction)} onChange={set("redaction")} />
                <Curseur id="roi-lecture" label="Lecture d'une candidature" min={1} max={10} value={v.lecture} shown={`${v.lecture}${NB}min`} onChange={set("lecture")} />
                <Curseur id="roi-appels" label="Appels de préqualification par poste" min={0} max={40} value={v.appels} shown={String(v.appels)} onChange={set("appels")} />
                <Curseur id="roi-duree" label="Durée d'un appel" min={5} max={45} step={5} value={v.duree} shown={`${v.duree}${NB}min`} onChange={set("duree")} />
                <Curseur id="roi-cout" label="Coût horaire d'un recruteur" min={25} max={90} value={v.cout} shown={`${v.cout}${NB}€${NB}/${NB}h`} onChange={set("cout")} note="roi-note-cout" />
              </div>
            </fieldset>
          </div>
          <div className="flex min-w-0 flex-col md:gap-4">
            <fieldset className={groupe(2)}>
              <legend className={legende("text-muted")}>Vos dépenses aujourd&apos;hui</legend>
              <div className="flex flex-col gap-1.5">
                <Curseur id="roi-annonces" label="Annonces payantes par poste" min={0} max={10} value={v.annonces} shown={String(v.annonces)} onChange={set("annonces")} />
                <Curseur id="roi-prix" label="Prix moyen d'une annonce" min={0} max={1000} step={10} value={v.prixAnnonce} shown={`${fmtInt(v.prixAnnonce)}${NB}€`} onChange={set("prixAnnonce")} note="roi-note-prix" />
                <Curseur id="roi-outils" label="Logiciels de recrutement, par mois" min={0} max={1000} step={10} value={v.outils} shown={`${fmtInt(v.outils)}${NB}€`} onChange={set("outils")} note="roi-note-outils" />
              </div>
            </fieldset>
            <fieldset className={groupe(3, "md:rounded-[16px] md:bg-soft md:p-4")}>
              <legend className={cx(legende("text-atlantic"), "md:float-left")}>Avec Hiry, nos hypothèses</legend>
              <div className="flex flex-col gap-1.5 md:clear-both">
                <Curseur id="roi-gardees" label="Annonces payantes gardées par poste" min={0} max={10} value={v.annoncesHiry} shown={String(v.annoncesHiry)} onChange={set("annoncesHiry")} note="roi-note-gardees" />
                <Curseur id="roi-redaction-hiry" label="Rédaction et mise en ligne d'une offre" min={0} max={240} step={15} value={v.redactionHiry} shown={minutes(v.redactionHiry)} onChange={set("redactionHiry")} />
                <Curseur id="roi-compatibles" label="Part des candidatures compatibles" min={5} max={50} step={5} value={v.compatibles} shown={`${v.compatibles}${NB}%`} onChange={set("compatibles")} note="roi-note-compatibles" />
              </div>
            </fieldset>
          </div>
        </div>
      </form>

      <section
        aria-label="Votre estimation"
        className="on-night relative min-w-0 overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#0f4b70_0%,#0b2433_71%)] p-5 text-white shadow-[0_30px_70px_rgb(15_75_112/0.28)]"
      >
        <span aria-hidden="true" className="absolute -top-[140px] -right-[120px] size-80 rounded-full bg-sky opacity-[0.18] blur-[80px]" />
        <div className="relative grid h-full gap-x-6 gap-y-4 md:max-lg:grid-cols-2 lg:flex lg:flex-col lg:justify-between lg:gap-3">
          <div className="flex min-w-0 flex-col gap-3">
            <h3 className={cx(LEGEND, "text-sky")}>Votre estimation sur 1 an</h3>
            <div className="rounded-[16px] bg-sky px-4 py-3 text-atlantic">
              <p className="text-[12.5px] leading-4">{netLabel}</p>
              <p className="mt-0.5 text-[34px] leading-10 font-semibold tracking-[-0.02em]">{net}</p>
              <p className="mt-0.5 text-[12px] leading-4">
                {r.multiple === null
                  ? "Nous chiffrons votre offre avec vous pendant la démo."
                  : cout
                    ? `À ce rythme, l'offre coûte plus que ce qu'elle économise. Vous gagnez ${fmtInt(r.heures)}${NB}h.`
                    : `Vous économisez ${fmtOne(r.multiple)} fois le prix de l'offre.`}
              </p>
            </div>
            <p className="flex flex-wrap items-baseline gap-x-2 text-[13.5px] leading-5 text-[#b9cfdc]">
              <span className="text-[30px] leading-9 font-semibold tracking-[-0.03em] whitespace-nowrap text-white">
                {fmtInt(r.heures)}
                {NB}h
              </span>{" "}
              <span>
                gagnées, soit <b className="font-semibold text-white">{fmtInt(r.jours)}</b> {Math.round(r.jours) > 1 ? "jours" : "jour"} de travail
              </span>
            </p>
            <div className="flex flex-col gap-1.5">
              <Barre label="Sans Hiry" total={`${fmtInt(r.sans)}${NB}h`} parts={[[REDACTION, pct(r.sansRedaction)], [LECTURE, pct(r.sansLecture)], [APPELS, pct(r.sansAppels)]]} />
              <Barre label="Avec Hiry" total={`${fmtInt(r.avec)}${NB}h`} parts={[[REDACTION, pct(r.avecRedaction)], [LECTURE, pct(r.avecLecture)]]} />
              <ul className="flex flex-wrap gap-x-3.5 text-[11.5px] leading-4 text-[#b9cfdc]">
                {[["Rédaction", REDACTION], ["Lecture", LECTURE], ["Appels", APPELS]].map(([t, c]) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <span aria-hidden="true" className="size-2 rounded-[3px]" style={{ background: c }} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex min-w-0 flex-col justify-between gap-3">
            <dl className="divide-y divide-white/10 rounded-[16px] border border-white/10 bg-white/[0.07] px-3.5 py-0.5">
              <Ligne label="Temps gagné" detail={`${fmtInt(r.heures)}${NB}h au coût horaire indiqué`} value={plus(r.valeurTemps)} />
              <Ligne
                label="Annonces payantes en moins"
                detail={r.annoncesEnMoins ? `${fmtInt(r.annoncesEnMoins)} sur ${fmtInt(v.annonces * v.postes)}${NB}; ${gardees ? `${fmtInt(gardees * v.postes)} à votre charge` : "aucune à votre charge"}` : "Aucune économie comptée"}
                value={plus(r.valeurAnnonces)}
              />
              <Ligne label="Logiciels remplacés" detail={`${fmtInt(v.outils)}${NB}€ par mois`} value={plus(r.valeurOutils)} />
              <Ligne
                label={`Offre ${r.plan ? r.plan.name : "ETI et grands comptes"}`}
                detail={
                  !r.plan
                    ? "Au-delà de 10 offres actives"
                    : r.plan.name === "Flex"
                      ? `HT, 2 périodes de 30 jours (399${NB}€ puis 349${NB}€)`
                      : `${r.plan.name === "Starter" ? "1 à 3" : "4 à 10"} offres actives, HT, payé à l'année`
                }
                value={r.plan ? `−${fmtEuro(r.plan.year)}` : "Sur devis"}
              />
            </dl>
            <Button href={ROUTES.demo} variant="night" className="w-full bg-white text-atlantic hover:bg-sky">
              Réserver une démo
            </Button>
          </div>
          {/* Résumé lu à chaque changement : la carte entière serait trop longue. */}
          <p aria-live="polite" className="sr-only">
            {`${fmtInt(r.heures)} h gagnées. ${netLabel}${NB}: ${net}.`}
          </p>
        </div>
      </section>

      {/* Notes des curseurs, repliées pour garder le calculateur sur un écran. */}
      <details className="rounded-[16px] border border-line bg-white lg:col-span-2">
        <summary className="flex min-h-11 items-center justify-between gap-4 px-5 py-2.5 text-[14px] leading-5 font-medium text-atlantic">
          {`D'où viennent ces chiffres${NB}?`}
          <span aria-hidden="true" className="acc-plus text-[18px]">+</span>
          <span aria-hidden="true" className="acc-minus text-[18px]">−</span>
        </summary>
        <dl className="grid gap-x-9 gap-y-3 px-5 pb-5 text-[13px] leading-5 text-muted md:grid-cols-2">
          <Note id="roi-note-cout" title="Coût horaire d'un recruteur">
            Coût horaire moyen du travail en France en 2025&nbsp;: 44,7&nbsp;€, charges comprises (
            <a href="https://www.insee.fr/fr/statistiques/8733109" target="_blank" rel="noopener" className="hit text-atlantic underline underline-offset-2">
              Insee
            </a>
            ).
          </Note>
          <Note id="roi-note-prix" title="Prix moyen d'une annonce">
            Prix moyen de 109 formats d&apos;annonces payantes en France{NB}: {PRIX_ANNONCE_MOYEN}{NB}€ HT (prix catalogue, octobre 2026).
          </Note>
          <Note id="roi-note-outils" title="Logiciels de recrutement">
            Ceux que Hiry remplacerait{NB}: ATS, multidiffusion, prise de rendez-vous. Mettez 0 si vous n&apos;en avez pas.
          </Note>
          <Note id="roi-note-gardees" title="Annonces payantes gardées">
            Les annonces payantes restent à votre charge, avec vos comptes. Vous en gardez moins si la diffusion gratuite suffit.
          </Note>
          <Note id="roi-note-compatibles" title="Candidatures compatibles">
            Les profils compatibles à plus de 70&nbsp;% vous sont présentés d&apos;abord. Les autres candidatures restent consultables.
          </Note>
          <Note title="Appels de préqualification">
            Avec Hiry, Hiron préqualifie chaque candidat lors d&apos;un échange unique, et vous lisez d&apos;abord les profils compatibles.
          </Note>
        </dl>
      </details>
    </div>
  );
}

function Note({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-medium text-text">{title}</dt>
      <dd id={id}>{children}</dd>
    </div>
  );
}
