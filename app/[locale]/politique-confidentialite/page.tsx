// Politique de confidentialité (refonte/pages/legal.md). Texte : content/legal/politique-confidentialite.mdx.
import LegalPage, { legalMetadata } from "@/app/components/site/legal/LegalPage";

export const metadata = legalMetadata("politique-confidentialite");

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <LegalPage slug="politique-confidentialite" params={params} />;
}
