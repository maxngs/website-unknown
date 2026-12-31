// ============================================================
// Frise graduée (Figma 497:13048). Piste grise, partie parcourue en dégradé
// Atlantic → Culture jusqu'à aujourd'hui, graduations, années, repères
// numérotés et pastille « Aujourd'hui » placée à la date du jour.
// Composant serveur : la date du jour est celle du rendu (page statique :
// date du build ; à revalider si la page reste longtemps sans build).
// ============================================================
export interface TimelineMark {
  /** Date ISO (« 2026-05-11 »). */
  date: string;
  /** Numéro affiché au-dessus du repère (« 01 »). */
  label: string;
  /** Texte lu par les lecteurs d'écran. */
  title: string;
}

const DAY = 86_400_000;

function toTime(iso: string) {
  return new Date(`${iso}T00:00:00Z`).getTime();
}

export default function Timeline({
  start,
  end,
  marks,
  today = new Date().toISOString().slice(0, 10),
  startLabel,
  className,
}: {
  start: string;
  end: string;
  marks: TimelineMark[];
  today?: string;
  /** Année écrite au début de la frise, quand elle ne commence pas en janvier. */
  startLabel?: string;
  className?: string;
}) {
  const t0 = toTime(start);
  const t1 = toTime(end);
  const pos = (iso: string) => Math.min(100, Math.max(0, ((toTime(iso) - t0) / (t1 - t0)) * 100));
  const now = pos(today);
  // La pastille s'étend vers le centre de la frise depuis la date du jour.
  const pillRight = now > 50;
  const PILL = 9; // largeur approximative de la pastille, en % de la frise
  const hidesYear = (p: number) =>
    pillRight ? p > now - PILL && p < now + 3 : p > now - 3 && p < now + PILL;

  // Années pleines comprises dans l'intervalle.
  const years: number[] = [];
  for (let y = new Date(t0).getUTCFullYear(); y <= new Date(t1).getUTCFullYear(); y++) {
    if (toTime(`${y}-01-01`) >= t0 && toTime(`${y}-01-01`) <= t1) years.push(y);
  }
  // Petites graduations : une par mois.
  const months: number[] = [];
  for (let t = t0; t <= t1; t += 30.44 * DAY) months.push(((t - t0) / (t1 - t0)) * 100);

  return (
    <div className={`relative h-[92px] min-w-0 ${className ?? ""}`}>
      <ol className="sr-only">
        {marks.map((m) => (
          <li key={m.label}>
            {m.label}. {m.title}
          </li>
        ))}
      </ol>
      <div aria-hidden="true">
        {/* Piste */}
        <div className="absolute inset-x-0 top-[48px] h-1 rounded-full bg-line" />
        <div
          className="absolute left-0 top-[48px] h-1 rounded-full bg-[linear-gradient(90deg,var(--color-atlantic),var(--color-culture))]"
          style={{ width: `${now}%` }}
        />
        {/* Graduations mensuelles */}
        {months.map((p) => (
          <span key={p} className="absolute top-[55px] h-[7px] w-px bg-line" style={{ left: `${p}%` }} />
        ))}
        {startLabel && (
          <span className="absolute top-[75px] left-0 font-mono text-[12px] leading-4 text-faint">{startLabel}</span>
        )}
        {/* Années */}
        {years.map((y) => {
          const p = pos(`${y}-01-01`);
          return (
            <span
              key={y}
              className="absolute top-[55px] flex flex-col items-center"
              style={{ left: `${p}%`, transform: p < 2 ? "none" : p > 98 ? "translateX(-100%)" : "translateX(-50%)" }}
            >
              <span className="h-4 w-px bg-faint" />
              {/* Libellé masqué s'il tombe sous la pastille « Aujourd'hui ». */}
              <span
                className={`mt-1 font-mono text-[12px] leading-4 text-faint ${hidesYear(p) ? "invisible" : ""}`}
              >
                {y}
              </span>
            </span>
          );
        })}
        {/* Repères */}
        {marks.map((m) => {
          const p = pos(m.date);
          return (
            <span
              key={m.label}
              className="absolute top-[18px] flex -translate-x-1/2 flex-col items-center"
              style={{ left: `${p}%` }}
            >
              <span className="font-mono text-[11.5px] leading-4 font-medium text-atlantic">{m.label}</span>
              <span className="mt-2.5 size-3 rounded-full border-2 border-white bg-atlantic" />
            </span>
          );
        })}
        {/* Aujourd'hui */}
        <span
          className="absolute top-[66px] flex items-center gap-1.5 rounded-pill bg-text px-2 py-0.5 text-[11.5px] leading-4 whitespace-nowrap text-white"
          style={{ left: `${now}%`, transform: pillRight ? "translateX(-100%)" : "none" }}
        >
          <span className="size-1.5 rounded-full bg-[#ff5a5a]" />
          Aujourd&apos;hui
        </span>
      </div>
    </div>
  );
}
