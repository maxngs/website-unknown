// Schémas des 5 onglets « Fonctionnalités » (Figma 110:7553, variantes
// 110:4080 à 110:7552). Décor : le texte de chaque onglet porte le sens.
import Image from "next/image";
import type { ReactNode } from "react";
import Logo from "../Logo";
import { cx } from "../ui";

function Box({
  label,
  title,
  sub,
  className,
  children,
}: {
  label?: string;
  title?: string;
  sub?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cx(
        "min-w-0 rounded-[10px] border border-[#dce3e9] bg-white px-3 py-2.5 shadow-[0_2px_3px_rgba(8,31,46,.05)]",
        className,
      )}
    >
      {label && (
        <p className="font-mono text-[10px] leading-[13px] font-medium tracking-[0.05em] text-atlantic">
          {label}
        </p>
      )}
      {title && (
        <p className="mt-1.5 text-[13.5px] leading-[18px] font-semibold text-pretty text-text">
          {title}
        </p>
      )}
      {sub && (
        <p className="mt-0.5 text-[11.5px] leading-4 text-pretty text-muted">
          {sub}
        </p>
      )}
      {children}
    </div>
  );
}

/** Barre centrale (fond atlantique). */
function Bar({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "mx-auto flex min-h-14 w-full max-w-[380px] items-center justify-between gap-3 rounded-[10px] bg-atlantic px-4 py-2.5 shadow-[0_8px_10px_rgba(8,31,46,.18)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="shrink-0 rounded-[5px] bg-sky px-[7px] py-[3px] font-mono text-[9.5px] leading-3 font-medium tracking-[0.05em] text-atlantic">
      {children}
    </span>
  );
}

function Chip({
  children,
  tone = "blue",
}: {
  children: ReactNode;
  tone?: "blue" | "green";
}) {
  return (
    <span
      className={cx(
        "rounded-[6px] px-[7px] py-[3px] text-[11px] leading-[15px] font-medium",
        tone === "green"
          ? "bg-positive-bg text-positive"
          : "bg-[#e8f4f9] text-atlantic",
      )}
    >
      {children}
    </span>
  );
}

/** Liaison verticale entre 2 étages ; en desktop, `n` départs se rejoignent. */
function Joint({ n = 1 }: { n?: number }) {
  return (
    <div className="relative mx-auto h-9 w-full lg:h-12" aria-hidden="true">
      {n > 1 && (
        <span
          className="absolute top-0 hidden h-1/2 border-b border-dashed border-[#b8c6d0] lg:block"
          style={{ left: `${50 / n}%`, right: `${50 / n}%` }}
        >
          {Array.from({ length: n }, (_, i) => (
            <span
              key={i}
              className="absolute top-0 h-full border-l border-[#b8c6d0]"
              style={{ left: `${(i / (n - 1)) * 100}%` }}
            />
          ))}
        </span>
      )}
      <span
        className={cx(
          "absolute bottom-0 left-1/2 border-l border-[#b8c6d0]",
          n > 1 ? "top-0 lg:top-1/2" : "top-0",
        )}
      />
      <span className="absolute bottom-0 left-1/2 size-0 -translate-x-1/2 border-x-4 border-t-[6px] border-x-transparent border-t-[#b8c6d0]" />
    </div>
  );
}

function Row({ children, cols }: { children: ReactNode; cols: 3 | 4 | 5 }) {
  return (
    <div
      className={cx(
        "grid gap-2 lg:gap-5",
        cols === 3 && "grid-cols-1 sm:grid-cols-3 lg:gap-10",
        cols === 4 && "grid-cols-2 lg:grid-cols-4",
        cols === 5 && "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 lg:gap-2.5",
      )}
    >
      {children}
    </div>
  );
}

const Lines = ({
  widths,
  color = "#dce3e9",
}: {
  widths: string[];
  color?: string;
}) => (
  <div className="mt-2 flex flex-col gap-2">
    {widths.map((w, i) => (
      <span
        key={i}
        className="block h-1.5 rounded-[3px]"
        style={{ width: w, background: color }}
      />
    ))}
  </div>
);

function Besoins() {
  return (
    <>
      <Row cols={3}>
        <Box label="LE POSTE" title="Commercial B2B" sub="CDI · Lyon" />
        <Box label="L'ÉQUIPE" title="6 personnes" sub="Terrain · autonomes" />
        <Box
          label="LA CULTURE"
          title="Autonomie"
          sub="Feedback chaque semaine"
        />
      </Row>
      <Joint n={3} />
      <Bar className="lg:max-w-[340px]">
        <Logo className="h-4 w-auto text-white" />
        <Badge>RÉDACTION ASSISTÉE</Badge>
      </Bar>
      <Joint />
      <Box
        label="OFFRE GÉNÉRÉE"
        className="mx-auto w-full max-w-[460px] px-4 py-3.5"
      >
        <p className="mt-1.5 text-[15px] leading-5 font-semibold text-text">
          Commercial B2B (H/F) · CDI · Lyon
        </p>
        <p className="mt-3 font-mono text-[9.5px] leading-3 tracking-[0.05em] text-faint">
          MISSIONS
        </p>
        <Lines widths={["87%", "78%", "65%"]} />
        <div className="mt-5 flex flex-wrap gap-1.5">
          <Chip>11 critères définis</Chip>
          <Chip>Culture intégrée</Chip>
          <Chip tone="green">✓ Prête à publier</Chip>
        </div>
      </Box>
    </>
  );
}

function Status({ children, off }: { children: ReactNode; off?: boolean }) {
  return (
    <p
      className={cx(
        "mt-2 flex items-center gap-1.5 font-mono text-[9.5px] leading-3 tracking-[0.05em]",
        off ? "text-faint" : "text-positive",
      )}
    >
      <span
        className={cx(
          "size-[7px] rounded-full",
          off ? "bg-[#c9d3db]" : "bg-positive",
        )}
      />
      {children}
    </p>
  );
}

function Diffusion() {
  const boards = [
    ["France Travail", "logo-france-travail", 76],
    ["Welcome to the Jungle", "logo-wttj", 30],
    ["APEC", "logo-apec", 29],
  ] as const;
  return (
    <>
      <Bar className="lg:max-w-[340px]">
        <span className="text-[16px] leading-5 font-semibold text-white">
          Commercial B2B (H/F)
        </span>
        <Badge>PUBLIÉE</Badge>
      </Bar>
      <Joint n={5} />
      <Row cols={5}>
        {/* Site carrières : pas encore disponible, jamais coché comme diffusé (décision 3). */}
        <Box className="min-h-[78px]">
          <p className="text-[13px] leading-4 font-semibold text-text">
            Site carrières · bientôt
          </p>
          <Status off>BIENTÔT</Status>
        </Box>
        {boards.map(([name, file, w]) => (
          <Box key={name} className="min-h-[78px]">
            <Image
              src={`/images/home/${file}.webp`}
              alt={name}
              width={w}
              height={30}
              className="mx-auto h-[30px] w-auto object-contain"
            />
            <Status>DIFFUSÉE</Status>
          </Box>
        ))}
        <div className="min-h-[78px] rounded-[10px] border border-dashed border-atlantic/60 bg-white/60 px-3 py-2 text-atlantic">
          <p className="text-[22px] leading-none font-medium">+</p>
          <p className="mt-1.5 text-[12.5px] leading-[15px] font-semibold">
            d&apos;autres
            <br />
            jobboards
          </p>
        </div>
      </Row>
      <Joint n={5} />
      <Box
        label="CANDIDATURES"
        className="mx-auto w-full max-w-[460px] px-4 py-3.5"
      >
        <p className="mt-1 flex items-baseline gap-3">
          <span className="text-[34px] leading-[37px] font-semibold text-text">
            100
          </span>
          <span className="text-[14px] text-muted">reçues au même endroit</span>
        </p>
        <div className="mt-3">
          <Chip>Chaque candidat échange avec Hiron avant de postuler</Chip>
        </div>
        <div className="mt-4 flex gap-2.5">
          {["36%", "24%", "18%", "12%"].map((w) => (
            <span
              key={w}
              className="block h-1.5 rounded-[3px] bg-[#e8f4f9]"
              style={{ width: w }}
            />
          ))}
        </div>
      </Box>
    </>
  );
}

function Check({ children, warn }: { children: ReactNode; warn?: boolean }) {
  return (
    <p className="flex gap-2 text-[12px] leading-4 text-text">
      <span
        className={cx(
          "w-2 font-semibold",
          warn ? "text-[#b54708]" : "text-positive",
        )}
      >
        {warn ? "!" : "✓"}
      </span>
      {children}
    </p>
  );
}

function Matching() {
  return (
    <>
      <Row cols={4}>
        <Box label="ÉCHANGE VOCAL" className="min-h-[92px]">
          <div className="mt-2 flex h-6 items-center gap-1">
            {[6, 12, 18, 10, 22, 14, 8, 20, 12, 16, 6, 14, 10, 8].map(
              (h, i) => (
                <span
                  key={i}
                  className={cx(
                    "w-[3px] rounded-[1.5px]",
                    i === 2 || i === 7 || i === 12
                      ? "bg-positive"
                      : "bg-atlantic",
                  )}
                  style={{ height: h }}
                />
              ),
            )}
          </div>
          <p className="mt-1.5 flex items-center gap-1.5 text-[11.5px] font-medium text-text">
            <Image
              src="/images/home/av-camille-r.webp"
              alt=""
              width={20}
              height={20}
              className="size-5 rounded-full"
            />
            12 min
          </p>
        </Box>
        <Box label="PROFIL À 360°" className="min-h-[92px]">
          <p className="mt-1.5 text-[11.5px] leading-[18px] text-text">
            · Compétences démontrées
            <br />· Motivation
            <br />· Façon de travailler
          </p>
        </Box>
        <Box
          label="VOTRE OFFRE"
          title="Commercial B2B"
          sub="Missions, compétences"
          className="min-h-[92px]"
        />
        <Box
          label="VOTRE CULTURE"
          title="Terrain, autonomie"
          sub="Rituels d'équipe"
          className="min-h-[92px]"
        />
      </Row>
      <Joint n={4} />
      <Bar className="min-h-16 flex-col items-start justify-center gap-1">
        <span className="flex items-center gap-1.5 text-[16px] font-semibold text-white">
          <Logo className="h-[15px] w-auto text-white" /> · Matching
        </span>
        <span className="font-mono text-[9.5px] leading-3 tracking-[0.05em] text-sky">
          NLP · SÉMANTIQUE · 12 DIMENSIONS
        </span>
      </Bar>
      <Joint />
      <Box className="mx-auto w-full max-w-[460px] px-4 py-3.5">
        <div className="flex items-start gap-2.5">
          <Image
            src="/images/home/av-camille-r.webp"
            alt=""
            width={36}
            height={36}
            className="size-9 rounded-full object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[15px] leading-5 font-semibold text-text">
              Camille R.
            </p>
            <p className="text-[11.5px] leading-4 text-muted">
              Commerciale B2B · 4 ans
            </p>
          </div>
          <div className="text-right">
            <p className="text-[24px] leading-[26px] font-semibold text-positive">
              87&nbsp;%
            </p>
            <p className="text-[10.5px] leading-[14px] font-medium text-positive">
              Bonne compatibilité
            </p>
          </div>
        </div>
        <p className="mt-3 font-mono text-[9.5px] leading-3 tracking-[0.05em] text-atlantic">
          SCORE EXPLIQUÉ
        </p>
        <div className="mt-2 flex flex-col gap-1.5">
          <Check>Prospection démontrée sur un cycle long</Check>
          <Check>Motivée par le secteur de l&apos;offre</Check>
          <Check>Façon de travailler proche de votre équipe</Check>
          <Check warn>À regarder&nbsp;: peu de grands comptes</Check>
        </div>
      </Box>
    </>
  );
}

function MiniCard({
  name,
  img,
  extra,
}: {
  name: string;
  img: string;
  extra?: ReactNode;
}) {
  return (
    <div className="flex h-14 items-start gap-1.5 rounded-[8px] border border-[#e4e9ee] bg-white p-2">
      <Image
        src={`/images/home/av-${img}.webp`}
        alt=""
        width={20}
        height={20}
        className="size-5 rounded-full object-cover"
      />
      <div className="min-w-0">
        <p className="truncate text-[11.5px] leading-4 font-semibold text-text">
          {name}
        </p>
        {extra ?? (
          <span className="mt-2.5 block h-[5px] w-[70px] max-w-full rounded-full bg-[#e3e9ee]" />
        )}
      </div>
    </div>
  );
}

function Suivi() {
  const cols = [
    [
      "NOUVEAU 4",
      [
        ["Léa K.", "lea-k"],
        ["Thomas L.", "thomas-l"],
      ],
    ],
    [
      "PRÉSÉLECTION 3",
      [
        ["Sarah M.", "sarah-m"],
        ["Yanis B.", "yanis-b"],
      ],
    ],
    [
      "ENTRETIEN 2",
      [
        ["Camille R.", "camille-r"],
        ["Nadia B.", "nadia-b"],
      ],
    ],
    ["FINAL 1", [["Julien P.", "julien-p"]]],
  ] as const;
  const feed = [
    ["10:02", "user", "Julie · Camille R. passe en Présélection"],
    ["10:14", "marc", "Marc · Avis favorable sur Camille R."],
    ["10:20", "user", "Julie · Entretien planifié · jeudi 10:00"],
  ] as const;
  return (
    <>
      <Row cols={4}>
        {cols.map(([t, people]) => (
          <div
            key={t}
            className="min-w-0 rounded-[10px] border border-[#dce3e9] bg-soft p-3 lg:h-[176px]"
          >
            <p className="font-mono text-[9.5px] leading-3 tracking-[0.05em] text-atlantic">
              {t}
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {people.map(([n, img]) => (
                <MiniCard
                  key={n}
                  name={n}
                  img={img}
                  extra={
                    n === "Camille R." ? (
                      <span className="mt-1 inline-block rounded-[5px] bg-positive-bg px-1.5 text-[9.5px] leading-[15px] font-medium text-positive">
                        Jeu. 10:00
                      </span>
                    ) : undefined
                  }
                />
              ))}
            </div>
          </div>
        ))}
      </Row>
      <Joint n={4} />
      <div className="mx-auto flex h-12 w-full max-w-[300px] items-center rounded-[10px] bg-atlantic px-4 shadow-[0_8px_10px_rgba(8,31,46,.18)]">
        <span className="flex items-center gap-1.5 text-[15px] font-semibold text-white">
          <Logo className="h-[15px] w-auto text-white" /> · Activité partagée
        </span>
      </div>
      <Joint />
      <Box
        label="FIL D'ACTIVITÉ"
        className="mx-auto w-full max-w-[560px] px-4 py-3.5"
      >
        <ul className="mt-3 flex flex-col gap-3">
          {feed.map(([h, who, t]) => (
            <li
              key={h}
              className="flex items-center gap-3 text-[12.5px] leading-4 text-text"
            >
              <span className="w-9 shrink-0 font-mono text-[11px] text-muted">
                {h}
              </span>
              <Image
                src={`/images/home/av-${who}.webp`}
                alt=""
                width={20}
                height={20}
                className="size-5 shrink-0 rounded-full object-cover"
              />
              <span className="min-w-0">{t}</span>
            </li>
          ))}
        </ul>
      </Box>
    </>
  );
}

function Decision() {
  return (
    <>
      <Row cols={3}>
        <Box label="SCORE EXPLIQUÉ">
          <p className="mt-1.5 text-[14px] leading-[18px] font-semibold text-positive">
            87&nbsp;%
          </p>
          <p className="mt-0.5 text-[11.5px] leading-4 text-muted">
            Bonne compatibilité
          </p>
        </Box>
        <Box label="AVIS DE MARC">
          <p className="mt-1.5 text-[14px] leading-[18px] font-semibold text-positive">
            ✓ Favorable
          </p>
          <p className="mt-0.5 text-[11.5px] leading-4 text-muted">
            Manager commercial
          </p>
        </Box>
        <Box label="ENTRETIEN">
          <p className="mt-1.5 text-[14px] leading-[18px] font-semibold text-positive">
            ✓ Jeudi, 10:00
          </p>
          <p className="mt-0.5 text-[11.5px] leading-4 text-muted">
            Avec Julie et Marc
          </p>
        </Box>
      </Row>
      <Joint n={3} />
      <Bar className="lg:max-w-[340px]">
        <span className="text-[15px] font-semibold text-white">
          Vous décidez
        </span>
        <Badge>DÉCISION HUMAINE</Badge>
      </Bar>
      <Joint />
      <div className="mx-auto grid w-full max-w-[540px] grid-cols-1 gap-2 sm:grid-cols-2 lg:gap-5">
        {(
          [
            ["Faire une proposition", "à Camille R."],
            ["Garder dans le vivier", "pour une prochaine offre"],
          ] as const
        ).map(([t, s]) => (
          <Box key={t} label="OPTION" className="px-3.5 py-3">
            <p className="mt-1.5 text-[14px] leading-[19px] font-semibold text-text">
              {t}
            </p>
            <p className="text-[11.5px] leading-4 text-muted">{s}</p>
          </Box>
        ))}
      </div>
      <p className="mt-8 text-center font-mono text-[9.5px] leading-3 tracking-[0.05em] text-muted">
        TOUTES LES CANDIDATURES RESTENT ACCESSIBLES · CHAQUE ÉTAPE EST TRACÉE
      </p>
    </>
  );
}

export const DIAGRAMS = [Besoins, Diffusion, Matching, Suivi, Decision];

/** Cadre commun : panneau tramé et fenêtre « app.hiry.fr ». */
export function DiagramFrame({
  tab,
  children,
}: {
  tab: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-[20px] border border-[#dce3e9] bg-soft bg-[linear-gradient(#e9eff3_1px,transparent_1px),linear-gradient(90deg,#e9eff3_1px,transparent_1px)] bg-[size:40px_40px] p-2.5 lg:p-[19px]">
      <div className="overflow-hidden rounded-[14px] border border-[#dce3e9] bg-white/72 shadow-[0_10px_30px_rgba(8,31,46,.06)]">
        <div className="relative flex h-[38px] items-center border-b border-[#dce3e9] pl-4">
          <span className="flex gap-[5px]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-2 rounded-full bg-[#dfe5ea]" />
            ))}
          </span>
          <span className="relative ml-5 flex h-full items-center text-[12.5px] font-medium text-text">
            {tab}
            <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-atlantic" />
          </span>
          <span className="ml-auto pr-4 font-mono text-[10px] tracking-[0.05em] text-faint max-sm:hidden">
            app.hiry.fr
          </span>
        </div>
        <div className="px-3 py-4 lg:h-[541px] lg:px-[19px] lg:pt-[34px]">
          {children}
        </div>
      </div>
    </div>
  );
}
