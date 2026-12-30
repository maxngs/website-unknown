// Rubrique du Mag, première page (refonte/pages/mag-silo.md).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiloPage, { siloMetadata } from "@/app/components/site/mag/SiloPage";
import { getMagSilo, MAG_SILOS } from "@/lib/site/mag";

type Props = { params: Promise<{ locale: string; silo: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => MAG_SILOS.map((s) => ({ locale: "fr", silo: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const silo = getMagSilo((await params).silo);
  return silo ? siloMetadata(silo, 1) : {};
}

export default async function Page({ params }: Props) {
  const { locale, silo: slug } = await params;
  const silo = getMagSilo(slug);
  if (locale !== "fr" || !silo) notFound();
  return <SiloPage silo={silo} n={1} />;
}
