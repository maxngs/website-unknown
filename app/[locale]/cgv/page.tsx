// Conditions générales de vente (refonte/pages/legal.md). Texte : content/legal/cgv.mdx.
import LegalPage, { legalMetadata } from "@/app/components/site/legal/LegalPage";

export const metadata = legalMetadata("cgv");

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <LegalPage slug="cgv" params={params} />;
}
