// Fiche de poste en .docx, générée au build à partir du modèle de la page :
// /fr/recruter/commercial/fiche-de-poste-commercial.docx
import { getFiche, getFiches } from "@/lib/site/fiches";
import { buildDocx } from "@/lib/site/docx";

export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = () =>
  getFiches().map((f) => ({ locale: "fr", metier: f.metier, fichier: `fiche-de-poste-${f.metier}.docx` }));

export async function GET(_: Request, { params }: { params: Promise<{ metier: string; fichier: string }> }) {
  const { metier, fichier } = await params;
  const fiche = getFiche(metier);
  if (!fiche || fiche.docx !== fichier) return new Response("Introuvable", { status: 404 });
  return new Response(new Uint8Array(buildDocx(`Fiche de poste\u00a0: ${fiche.name}`, fiche.rows)), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${fiche.docx}"`,
    },
  });
}
