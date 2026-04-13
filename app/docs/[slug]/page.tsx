import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllDocs, getDocBySlug, getDocsNavigation } from "@/lib/content";

const categoryOrder: Record<string, number> = {
  入门指南: 1,
  核心功能: 2,
  开发者: 3,
  帮助: 4,
};

export function generateStaticParams() {
  return getAllDocs().map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getDocBySlug(slug);
  if (!doc) return {};
  return {
    title: doc.meta.title,
    description: doc.meta.description,
  };
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = await getDocBySlug(slug);
  if (!doc) notFound();

  const navigation = getDocsNavigation();
  const sortedCategories = Object.entries(navigation).sort(
    ([a], [b]) => (categoryOrder[a] || 99) - (categoryOrder[b] || 99)
  );

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <Link
                href="/docs"
                className="text-sm text-primary font-medium mb-6 block hover:text-primary-dark"
              >
                &larr; 文档首页
              </Link>
              <nav className="space-y-6">
                {sortedCategories.map(([category, docs]) => (
                  <div key={category}>
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      {category}
                    </h3>
                    <ul className="space-y-1">
                      {docs.map((d) => (
                        <li key={d.slug}>
                          <Link
                            href={`/docs/${d.slug}`}
                            className={`block px-3 py-1.5 text-sm rounded-lg transition-colors ${
                              d.slug === slug
                                ? "bg-primary/10 text-primary font-medium"
                                : "text-gray-600 hover:text-primary hover:bg-gray-50"
                            }`}
                          >
                            {d.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1 min-w-0">
            {/* Mobile breadcrumb */}
            <div className="lg:hidden mb-4">
              <Link
                href="/docs"
                className="text-sm text-primary hover:text-primary-dark"
              >
                &larr; 返回文档
              </Link>
            </div>

            <div className="mb-6">
              <span className="text-sm text-primary font-medium">
                {doc.meta.category}
              </span>
              <h1 className="text-3xl font-bold text-dark mt-1">
                {doc.meta.title}
              </h1>
              {doc.meta.description && (
                <p className="text-gray-500 mt-2">{doc.meta.description}</p>
              )}
            </div>

            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: doc.contentHtml }}
            />
          </main>
        </div>
      </div>
    </div>
  );
}
