// Bandeau candidats, au-dessus du header (Figma, header validé).
// Mobile : « Candidat ? Créez votre profil » seulement.
import { APP_LINKS } from "@/lib/site/navigation";

export default function CandidateBanner() {
  return (
    <div className="bg-soft text-atlantic">
      <p className="wrap flex flex-wrap items-center justify-center gap-x-4 gap-y-1 py-2.5 text-center text-[14px] leading-5">
        <span className="t-eyebrow">Candidat&nbsp;?</span>
        <a href={APP_LINKS.signupCandidate} className="hit link-underline text-[14px] leading-5 font-medium">
          Créez votre profil
        </a>
        <span aria-hidden="true" className="hidden md:inline">
          ·
        </span>
        <a
          href={APP_LINKS.signin}
          className="hit link-underline hidden text-[14px] leading-5 font-medium md:inline"
        >
          Se connecter à l&apos;application
        </a>
      </p>
    </div>
  );
}
