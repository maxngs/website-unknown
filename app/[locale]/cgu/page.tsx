// Conditions générales d'utilisation (refonte/pages/legal.md). Texte : content/legal/cgu.mdx.
import LegalPage, { legalMetadata } from "@/app/components/site/legal/LegalPage";

export const metadata = legalMetadata("cgu");

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <LegalPage slug="cgu" params={params} />;
}
