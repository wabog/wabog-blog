import { getAllPosts, getAllTags, getCuratedTagOrder } from "@/lib/posts";

// blog.wabog.com/llms.txt: índice del blog para modelos de lenguaje (formato de llmstxt.org).
// Se genera en cada build a partir de content/posts, así que cada artículo publicado aparece solo.
// El texto de Wabog y las páginas comerciales los mantiene el estratega SEO en wabog.com/llms.txt.

const SITE_URL = "https://blog.wabog.com";

export const dynamic = "force-static";

function line(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

export function GET() {
  const posts = getAllPosts();
  const names = new Map(getAllTags().map((tag) => [tag.slug, tag.name]));
  const order = getCuratedTagOrder();
  const sections = new Map<string, string[]>();

  for (const post of posts) {
    const primary = order.find((slug) => post.tags.some((tag) => tag.slug === slug)) ?? "otros";
    const entry = `- [${line(post.title)}](${SITE_URL}/${post.slug}/): ${line(post.excerpt)}`;
    sections.set(primary, [...(sections.get(primary) ?? []), entry]);
  }

  const body = [...order, "otros"]
    .filter((slug) => sections.has(slug))
    .map((slug) => `## ${slug === "otros" ? "Otros temas" : names.get(slug) ?? slug}\n\n${sections.get(slug)!.join("\n")}`)
    .join("\n\n");

  const text = `# Blog de Wabog

> Guías prácticas sobre vigilancia judicial, IA para abogados y LegalTech en Colombia, escritas por Wabog, un software colombiano de vigilancia judicial con IA. Cada artículo cita sus fuentes oficiales.

Sobre Wabog (producto, planes, conector MCP): https://wabog.com/llms.txt

${body}
`;

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
