// Section Tarifs de la home (Figma 133:5243) : carte de prix et 4 tuiles
// animées. Composant serveur ; seule la boucle des tuiles est cliente.
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ROUTES } from "@/lib/site/navigation";
import { Button, SmartLink, cx } from "../ui";
import TileLoop from "./TileLoop";

function Tile({
  title,
  text,
  children,
  className,
}: {
  title: string;
  text: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "flex min-h-[272px] min-w-0 flex-col gap-1.5 overflow-hidden rounded-[24px] px-[26px] py-6",
        className,
      )}
    >
      <h3 className="text-[17px] leading-[1.4] font-semibold text-text">
        {title}
      </h3>
      <p className="text-[13.5px] leading-[1.5] text-muted">{text}</p>
      <div aria-hidden="true" className="mt-auto pt-4">
        {children}
      </div>
    </div>
  );
}

const WAVES = [
  9, 18, 27, 16, 24, 13, 33, 22, 12, 28, 20, 34, 16, 24, 10, 28, 19, 13, 28, 15,
  21, 10, 23, 15, 18, 12, 23, 8, 15, 10,
];

function HironTile() {
  return (
    <div className="relative h-[156px] max-w-[332px]">
      <div className="relative h-24 rounded-[16px] bg-white shadow-[0_4px_14px_rgba(8,31,46,.08)]">
        <span className="tl-halo absolute top-[10px] left-[10px] size-12 rounded-full bg-atlantic/15" />
        <span className="absolute top-4 left-4 grid size-9 place-items-center rounded-full bg-atlantic text-[14px] font-semibold text-white">
          H
        </span>
        <span className="absolute top-[10px] right-[10px] size-12 rounded-full bg-sky/70" />
        <Image
          src="/images/home/av-camille-r.webp"
          alt=""
          width={36}
          height={36}
          className="absolute top-4 right-4 size-9 rounded-full object-cover"
        />
        <span className="absolute top-[17px] right-[70px] left-[66px] flex h-[34px] items-center justify-between">
          {WAVES.map((h, i) => (
            <span
              key={i}
              className="tl-wave w-[3px] rounded-[1.5px]"
              style={
                {
                  "--h": `${h}px`,
                  animationDelay: `${(i % 7) * 80}ms`,
                } as CSSProperties
              }
            />
          ))}
        </span>
        <span className="absolute top-[69px] left-4 flex items-center gap-1.5 font-mono text-[11px] leading-[15px] text-muted">
          <span className="size-[7px] rounded-full bg-positive" />
          <span className="tl-a">Échange vocal · 02:14</span>
          <span className="tl-b">Échange terminé · 12 min</span>
        </span>
        <span className="absolute top-[65px] right-2.5 flex items-center gap-[5px] rounded-pill bg-[#e8f4f9] px-2 py-[3px] text-[10.5px] leading-[14px] font-medium text-atlantic">
          <span className="size-1.5 rounded-full bg-atlantic" />
          <span className="tl-a">Hiron parle</span>
          <span className="tl-b">Profil à 360° prêt</span>
        </span>
      </div>
      <p className="tl-a absolute top-[106px] left-0 rounded-[10px] bg-white/75 px-3 py-2 text-[11.5px] leading-4 text-text">
        «&nbsp;Parlez-moi d&apos;une vente dont vous êtes fière.&nbsp;»
      </p>
      <p className="tl-b absolute top-[110px] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-pill bg-white py-[7px] pr-3 pl-2.5 text-[11.5px] leading-4 font-medium whitespace-nowrap text-text shadow-[0_4px_12px_rgba(8,31,46,.10)]">
        <span className="text-[12px] font-semibold text-positive">✓</span>
        Compatible à 87&nbsp;% · arrive en tête
      </p>
    </div>
  );
}

function MatchingTile() {
  const bars = [
    ["Compétences requises", 86],
    ["Motivation", 92],
    ["Culture d'entreprise", 81],
  ] as const;
  return (
    <div className="relative min-h-[168px] max-w-[332px] pt-16 pl-[112px]">
      <span className="absolute top-1.5 left-0 flex items-center gap-2 rounded-pill bg-white py-[5px] pr-3 pl-[5px] text-[11.5px] leading-4 font-medium text-text shadow-[0_2px_6px_rgba(8,31,46,.06)]">
        <Image
          src="/images/home/av-camille-r.webp"
          alt=""
          width={24}
          height={24}
          className="size-6 rounded-full object-cover"
        />
        Camille R. · Commerciale B2B
      </span>
      <svg
        width="92"
        height="92"
        viewBox="0 0 92 92"
        className="absolute top-[60px] left-0 -rotate-90"
      >
        <circle
          cx="46"
          cy="46"
          r="41"
          fill="none"
          stroke="#dce3e9"
          strokeWidth="8"
        />
        <circle
          className="tl-arc"
          cx="46"
          cy="46"
          r="41"
          fill="none"
          stroke="#0a7a50"
          strokeWidth="8"
          strokeLinecap="round"
          pathLength="100"
        />
      </svg>
      <span className="absolute top-[93px] left-0 flex w-[92px] items-baseline justify-center gap-0.5">
        <span className="tl-count text-[24px] leading-[26px] font-semibold text-positive" />
        <span className="text-[11px] font-medium text-muted">%</span>
      </span>
      {/* Barres puis mention, dans le flux : la mention ne peut plus passer sous une barre. */}
      <div className="flex flex-col gap-3">
        {bars.map(([l, v]) => (
          <div key={l}>
            <p className="flex justify-between text-[11px] leading-[15px] text-muted">
              {l}
              <b className="font-semibold text-text">
                <span className="tl-a">0&nbsp;%</span>
                <span className="tl-b">{v}&nbsp;%</span>
              </b>
            </p>
            <span className="mt-1 block h-1 rounded-[2px] bg-[#dce3e9]">
              <span
                className="tl-bar block h-1 rounded-[2px] bg-atlantic"
                style={{ "--w": `${v}%` } as CSSProperties}
              />
            </span>
          </div>
        ))}
      </div>
      <p className="tl-note mt-2.5 text-[10.5px] leading-[14px] font-medium text-atlantic">
        + 9 autres dimensions
      </p>
    </div>
  );
}

function OffresTile() {
  const offres = [
    ["Commerciale B2B (H/F)", 8],
    ["Assistant marketing · alternance", 6],
    ["Technicien de maintenance", 5],
  ] as const;
  return (
    <div className="relative h-[168px] max-w-[332px]">
      <div className="flex flex-col gap-2 pt-1">
        {offres.map(([o, n], i) => (
          <div
            key={o}
            className="tl-row flex h-10 items-center gap-2 rounded-[10px] border border-[#e4e9ee] bg-white pr-2.5 pl-[11px] shadow-[0_1px_3px_rgba(8,31,46,.04)]"
            style={{ animationDelay: `${i * 260}ms` }}
          >
            <span className="size-[7px] shrink-0 rounded-full bg-positive" />
            <span className="min-w-0 flex-1 truncate text-[12px] font-medium text-text">
              {o}
            </span>
            <span className="tl-a rounded-[6px] bg-[#e8f4f9] px-[7px] py-0.5 text-[10.5px] font-medium text-atlantic">
              En ligne
            </span>
            <span className="tl-b rounded-[6px] bg-positive-bg px-[7px] py-0.5 text-[10.5px] font-medium whitespace-nowrap text-positive">
              {n} compatibles
            </span>
          </div>
        ))}
      </div>
      <p className="absolute top-[150px] left-0 font-mono text-[10.5px] leading-[14px] text-atlantic">
        3 / 10 offres actives
      </p>
    </div>
  );
}

function EquipeTile() {
  return (
    <div className="relative h-[168px] max-w-[332px]">
      <div className="absolute top-[120px] left-0 flex items-center">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="relative -mr-1.5 size-11 shrink-0">
            <span
              className="tl-ring absolute -inset-0.5 rounded-full border-2 border-positive"
              style={{ animationDelay: `${i * 300}ms` }}
            />
            <Image
              src={`/images/home/equipe-${i}.webp`}
              alt=""
              width={44}
              height={44}
              className="relative size-11 rounded-full border-2 border-white object-cover"
            />
          </span>
        ))}
        <span className="ml-5 text-[11px] font-medium text-muted">
          Votre équipe
        </span>
      </div>
      <div className="tl-note absolute top-1.5 left-0 rounded-[12px] bg-white px-[11px] pt-[9px] pb-2.5 shadow-[0_6px_16px_rgba(8,31,46,.08)]">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-text">
          <Image
            src="/images/home/av-marc.webp"
            alt=""
            width={18}
            height={18}
            className="size-[18px] rounded-full"
          />
          Marc · Manager
        </p>
        <p className="mt-[5px] flex items-center gap-1.5 text-[11.5px] text-text">
          Camille R.&nbsp;: à rencontrer
          <span className="rounded-[6px] bg-positive-bg px-1.5 text-[10px] font-medium text-positive">
            Avis favorable
          </span>
        </p>
      </div>
      <div className="tl-note absolute top-14 left-[145px] max-sm:right-0 max-sm:left-auto rounded-[12px] bg-white px-[11px] pt-[9px] pb-2.5 shadow-[0_6px_16px_rgba(8,31,46,.08)] [transition-delay:.25s]">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-text">
          <Image
            src="/images/home/av-julie.webp"
            alt=""
            width={18}
            height={18}
            className="size-[18px] rounded-full"
          />
          Julie · Recrutement
        </p>
        <p className="mt-[5px] text-[11.5px] whitespace-nowrap text-text">
          Entretien planifié jeudi, 10:00
        </p>
      </div>
    </div>
  );
}

export default function TarifsBento() {
  return (
    <div className="wrap py-[72px] lg:py-[110px]">
      <p
        className="e t-eyebrow text-center text-atlantic max-lg:text-left"
        data-t=".95,.7"
      >
        Tarifs
      </p>
      <h2
        id="tarifs-titre"
        className="e mt-5 text-center text-[28px] leading-[1.2] font-semibold tracking-[-0.025em] text-text max-lg:text-left lg:text-[44px] lg:leading-[1.12]"
        data-t=".95,.7"
      >
        Tout ce qu&apos;il faut pour recruter les bons profils.
      </h2>
      <TileLoop className="mt-9 lg:mt-11">
        <div className="e flex flex-col gap-4 lg:flex-row" data-t=".95,.7">
          <div className="flex min-w-0 flex-col gap-4 rounded-[26px] bg-[linear-gradient(125deg,#0f4b70_0%,#071e2e_72%)] p-7 lg:min-h-[560px] lg:w-[400px] lg:shrink-0 lg:p-9">
            <p className="t-eyebrow text-[12px] text-sky">Abonnement</p>
            <p className="text-[16px] leading-[1.4] text-night-muted">
              À partir de
            </p>
            <p className="flex items-baseline gap-2.5">
              <span className="text-[56px] leading-[1.12] font-semibold tracking-[-0.025em] text-white lg:text-[72px]">
                199&nbsp;€
              </span>
              <span className="text-[18px] leading-[1.4] text-night-muted">
                HT / mois
              </span>
            </p>
            <p className="text-[15px] leading-[1.55] text-night-muted">
              Toute la plateforme, la préqualification par Hiron et le matching
              prédictif. Démarrage en 1 à 2 semaines.
            </p>
            <div className="mt-auto flex flex-col gap-4 pt-4">
              <Button
                href={ROUTES.demo}
                variant="night"
                className="w-full justify-center bg-white text-atlantic hover:bg-sky"
              >
                Réserver une démo
              </Button>
              <SmartLink
                href={ROUTES.tarifs}
                className="hit text-center text-[15px] font-medium text-sky underline underline-offset-2"
              >
                Voir tous les tarifs →
              </SmartLink>
            </div>
          </div>
          <div className="grid min-w-0 flex-1 gap-4 md:grid-cols-2">
            <Tile
              title="Fini les candidatures hors sujet"
              text="Un échange vocal unique de 10 à 15 minutes avec Hiron."
              className="bg-[linear-gradient(145deg,#f1fdff_0%,#c4f8ff_72%)]"
            >
              <HironTile />
            </Tile>
            <Tile
              title="Matching sur 12 dimensions"
              text="Chaque score est expliqué."
              className="bg-soft"
            >
              <MatchingTile />
            </Tile>
            <Tile
              title="De 1 à 10 offres actives"
              text="Diffusées sur une dizaine de jobboards."
              className="bg-soft"
            >
              <OffresTile />
            </Tile>
            <Tile
              title="Jusqu'à 10 utilisateurs"
              text="Vos recruteurs et vos managers, au même endroit."
              className="bg-soft"
            >
              <EquipeTile />
            </Tile>
          </div>
        </div>
      </TileLoop>
      <div
        className="e mt-5 flex flex-col gap-2 rounded-[20px] bg-night px-[26px] py-5 text-[15px] leading-[1.4] lg:flex-row lg:items-center lg:justify-between"
        data-t=".95,.7"
      >
        <p className="font-medium text-white">
          ETI et grands comptes&nbsp;: au-delà de 10 offres actives, une offre
          sur devis.
        </p>
        <SmartLink
          href={ROUTES.demo}
          className="hit font-semibold text-sky hover:underline"
        >
          Réserver une démo →
        </SmartLink>
      </div>
    </div>
  );
}
