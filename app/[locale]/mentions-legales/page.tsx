// Mentions légales (refonte/pages/legal.md). Texte : content/legal/mentions-legales.mdx.
import LegalPage, { legalMetadata } from "@/app/components/site/legal/LegalPage";

export const metadata = legalMetadata("mentions-legales");

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <LegalPage slug="mentions-legales" params={params} />;
}
