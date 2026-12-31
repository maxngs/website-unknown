// Cercle des 12 étoiles de l'Union européenne (SVG), sur un carré de 100.
// Décoratif : le texte « Union européenne » est toujours écrit à côté.
const STAR = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 ? 0.4 : 1;
  const a = (Math.PI / 5) * i - Math.PI / 2;
  return [r * Math.cos(a), r * Math.sin(a)] as const;
});

export default function EuStars({
  radius = 38,
  star = 6,
  color = "#ffcc00",
  className,
}: {
  /** Rayon du cercle et taille d'une étoile, en % du carré. */
  radius?: number;
  star?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100" className={className} fill={color}>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (Math.PI / 6) * i;
        const cx = 50 + radius * Math.sin(a);
        const cy = 50 - radius * Math.cos(a);
        return (
          <polygon key={i} points={STAR.map(([x, y]) => `${(cx + star * x).toFixed(2)},${(cy + star * y).toFixed(2)}`).join(" ")} />
        );
      })}
    </svg>
  );
}
