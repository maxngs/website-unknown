// Image de partage d'un article : la couverture, en 1 200 × 630.
import { ImageResponse } from "next/og";
import { getPost, getPostsBySilo } from "@/lib/blog";
import { coverKeyword, getMagSilo, MAG_SILOS } from "@/lib/site/mag";

export const alt = "Le Mag de Hiry";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const generateStaticParams = () =>
  MAG_SILOS.flatMap((s) => getPostsBySilo(s.slug).map((p) => ({ locale: "fr", silo: s.slug, slug: p.slug })));

export default async function Image({ params }: { params: Promise<{ silo: string; slug: string }> }) {
  const { silo, slug } = await params;
  const info = getMagSilo(silo);
  const post = info && getPost(info.slug, slug);
  if (!info || !post) return new Response("Introuvable", { status: 404 });
  const [from, to] = info.slug === "candidats" ? ["#5b47b8", "#ffb28c"] : ["#0f4b70", "#2b9ac9"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px 88px",
          color: "#fff",
          position: "relative",
          backgroundImage: `linear-gradient(146deg, ${from} 0%, ${to} 71%)`,
        }}
      >
        {[820, 570, 315].map((d) => (
          <div
            key={d}
            style={{ position: "absolute", width: d, height: d, left: 1056 - d / 2, top: 315 - d / 2, borderRadius: d, border: "2px solid rgba(255,255,255,.25)" }}
          />
        ))}
        {Array.from({ length: 100 }, (_, i) => (
          <div
            key={i}
            style={{ position: "absolute", left: i * 12, bottom: 0, width: 2, height: i % 10 ? 22 : 40, background: `rgba(255,255,255,${i % 10 ? 0.4 : 0.6})` }}
          />
        ))}
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 2 }}>{`LE MAG · ${info.name.toUpperCase()}`}</div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 860 }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 1.04 }}>{coverKeyword(post)}</div>
          <div style={{ display: "flex", fontSize: 34, lineHeight: 1.3, marginTop: 24 }}>{post.title}</div>
        </div>
      </div>
    ),
    size,
  );
}
