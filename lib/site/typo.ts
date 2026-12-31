// Typographie française : espace insécable avant « ? », « ! », « : », « ; »,
// « % » et « € », entre les milliers (« 1 897 »), et après « « » / avant « » ». À appliquer aux textes qui
// viennent de données (titres d'articles, frontmatter…). Les textes écrits
// dans le code portent déjà leurs espaces insécables.
const NBSP = "\u00a0";

export function frTypo(text: string): string {
  return text
    .replace(/ ([?!:;%€»])/g, `${NBSP}$1`)
    .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`)
    .replace(/« /g, `«${NBSP}`);
}
