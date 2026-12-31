// Balise JSON-LD d'une page de la refonte (données : lib/site/seo.ts).
import { serializeLd } from "@/lib/site/seo";

export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Sérialisation sûre : « < » échappé (lib/site/seo.ts).
      dangerouslySetInnerHTML={{ __html: serializeLd(data) }}
    />
  );
}
