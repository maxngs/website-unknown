// Rubrique du Mag, pages 2 et suivantes : une adresse et une canonical par page.
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import SiloPage, { siloMetadata } from "@/app/components/site/mag/SiloPage";
import { getMagSilo, MAG_SILOS, siloPages } from "@/lib/site/mag";

type Props = { params: Promise<{ locale: string; silo: string; n: string }> };

export const generateStaticParams = () =>
  MAG_SILOS.flatMap((s) =>
    Array.from({ length: siloPages(s.slug).pages - 1 }, (_, i) => ({ locale: "fr", silo: s.slug, n: String(i + 2) })),
  );

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { silo, n } = await params;
  const info = getMagSilo(silo);
  return info ? siloMetadata(info, Number(n) || 1) : {};
}

export default async function Page({ params }: Props) {
  const { locale, silo: slug, n } = await params;
  const silo = getMagSilo(slug);
  if (locale !== "fr" || !silo || !/^[1-9]\d*$/.test(n)) notFound();
  if (n === "1") permanentRedirect(silo.href);
  if (Number(n) > siloPages(silo.slug).pages) notFound();
  return <SiloPage silo={silo} n={Number(n)} />;
}
