// Toute adresse inconnue sous /fr ou /en : page 404 du nouveau site
// (app/[locale]/not-found.tsx), avec le code HTTP 404.
import { notFound } from "next/navigation";

export default function CatchAll() {
  notFound();
}
