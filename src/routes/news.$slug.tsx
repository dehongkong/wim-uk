import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { NEWS } from "./news";

export const Route = createFileRoute("/news/$slug")({
  loader: ({ params }) => {
    const item = NEWS.find((n) => n.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Women in Mining UK` },
          { name: "description", content: loaderData.body.slice(0, 160) },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.body.slice(0, 160) },
          { property: "og:type", content: "article" },
          { property: "og:url", content: `https://wim-uk.lovable.app/news/${loaderData.slug}` },
        ]
      : [],
    links: loaderData
      ? [{ rel: "canonical", href: `https://wim-uk.lovable.app/news/${loaderData.slug}` }]
      : [],
    scripts: loaderData
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: loaderData.title,
              datePublished: loaderData.date,
              articleBody: loaderData.body,
              url: `https://wim-uk.lovable.app/news/${loaderData.slug}`,
              publisher: {
                "@type": "Organization",
                name: "Women in Mining UK",
              },
            }),
          },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <PageShell kicker="News" title="Article not found" intro="That news article doesn't exist or has moved.">
      <Section>
        <Link to="/news" className="text-primary underline underline-offset-4">← Back to all news</Link>
      </Section>
    </PageShell>
  ),
  component: NewsArticle,
});

function NewsArticle() {
  const item = Route.useLoaderData();
  return (
    <PageShell
      kicker={`News / ${item.date}`}
      title={item.title}
    >
      <Section>
        <article className="max-w-3xl">
          <p className="text-lg leading-relaxed text-muted-foreground">{item.body}</p>
          <p className="mt-10">
            <Link to="/news" className="text-primary underline underline-offset-4">
              ← Back to all news
            </Link>
          </p>
        </article>
      </Section>
    </PageShell>
  );
}
