// Aperçu d'un profil à 360° (Camille R., portrait fictif) : carte démo du
// mega menu Produit et tuiles du menu mobile (Figma 506:450, 510:5073).
// Décoratif : masqué aux lecteurs d'écran, le lien voisin porte le sens.
import Image from "next/image";

export default function ProfilePreview({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex flex-col gap-2.5 rounded-[14px] bg-white p-3.5 text-left ${className ?? ""}`}
    >
      <div className="flex items-center gap-2">
        <Image
          src="/images/personnes/camille-r-256.webp"
          alt=""
          width={28}
          height={28}
          className="size-7 rounded-full object-cover"
        />
        <div className="leading-none">
          <p className="text-[12.5px] leading-4 font-semibold text-text">Camille R.</p>
          <p className="font-mono text-[9.5px] leading-3 text-faint">Profil à 360°</p>
        </div>
      </div>
      <p className="flex items-baseline gap-1.5">
        <span className="text-[22px] leading-7 font-semibold text-atlantic">87&nbsp;%</span>
        <span className="text-[12px] leading-4 text-muted">compatible</span>
      </p>
      <p>
        <span className="inline-flex rounded-pill bg-positive-bg px-2 py-0.5 text-[10.5px] leading-4 font-medium text-positive">
          ✓ Score expliqué
        </span>
      </p>
    </div>
  );
}
