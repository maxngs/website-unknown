// Couverture d'article du Mag (Figma, carte « À la une » du menu Ressources) :
// dégradé Atlantic → Culture, cercles concentriques à droite, règle graduée
// en bas, surtitre et mot-clé en blanc. Décorative pour l'essentiel : le
// mot-clé reprend le sujet de l'article.
export default function MagCover({
  eyebrow,
  keyword,
  className,
}: {
  eyebrow: string;
  keyword: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-cover-gradient text-white ${className ?? ""}`}>
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full"
        preserveAspectRatio="xMaxYMid slice"
        viewBox="0 0 300 112"
        fill="none"
      >
        <circle cx="330" cy="50" r="130" stroke="#fff" strokeOpacity=".18" />
        <circle cx="330" cy="50" r="90" stroke="#fff" strokeOpacity=".14" />
        <circle cx="330" cy="50" r="50" stroke="#fff" strokeOpacity=".22" />
        {Array.from({ length: 50 }, (_, i) => (
          <line
            key={i}
            x1={6 + i * 6}
            x2={6 + i * 6}
            y1={i % 10 === 0 ? 104 : 108}
            y2={112}
            stroke="#fff"
            strokeOpacity={i % 10 === 0 ? 0.55 : 0.35}
          />
        ))}
      </svg>
      <div className="relative flex h-full flex-col justify-between px-[18px] pt-5 pb-7">
        <p className="font-mono text-[9px] leading-3 tracking-[0.08em] uppercase opacity-90">
          {eyebrow}
        </p>
        <p className="text-[23px] leading-7 font-semibold">{keyword}</p>
      </div>
    </div>
  );
}
