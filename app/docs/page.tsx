import type { Metadata } from "next";
import Link from "next/link";
import { getAllDocs, getDocsNavigation } from "@/lib/content";

export const metadata: Metadata = {
  title: "帮助文档",
  description:
    "聚道云 AI 帮助文档中心，包含快速开始、功能指南、API 参考和常见问题解答。",
};

const categoryOrder: Record<string, number> = {
  入门指南: 1,
  核心功能: 2,
  开发者: 3,
  帮助: 4,
};

export default function DocsPage() {
  const navigation = getDocsNavigation();
  const allDocs = getAllDocs();
  const firstDoc = allDocs[0];

  const sortedCategories = Object.entries(navigation).sort(
    ([a], [b]) => (categoryOrder[a] || 99) - (categoryOrder[b] || 99)
  );

  return (
    <>
      <section className="bg-dark py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            帮助文档
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            从快速开始到高级用法，帮助您充分利用聚道云 AI 的全部能力
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Quick start banner */}
          {firstDoc && (
            <Link
              href={`/docs/${firstDoc.slug}`}
              className="block mb-12 bg-primary rounded-2xl p-8 text-white hover:bg-primary-dark transition-colors"
            >
              <div className="flex items-center gap-3 mb-2">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                <span className="font-semibold text-lg">快速开始</span>
              </div>
              <p className="text-white/70">
                5 分钟内创建您的第一个 AI 数字员工 &rarr;
              </p>
            </Link>
          )}

          {/* Doc categories grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sortedCategories.map(([category, docs]) => (
              <div
                key={category}
                className="bg-white rounded-xl border border-gray-200 p-6"
              >
                <h2 className="text-lg font-bold text-dark mb-4">
                  {category}
                </h2>
                <ul className="space-y-3">
                  {docs.map((doc) => (
                    <li key={doc.slug}>
                      <Link
                        href={`/docs/${doc.slug}`}
                        className="flex items-start gap-3 group"
                      >
                        <svg
                          className="w-5 h-5 text-gray-400 group-hover:text-primary mt-0.5 flex-shrink-0 transition-colors"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                        <div>
                          <span className="text-dark font-medium group-hover:text-primary transition-colors">
                            {doc.title}
                          </span>
                          {doc.description && (
                            <p className="text-sm text-gray-500 mt-0.5">
                              {doc.description}
                            </p>
                          )}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "聚道云 AI 帮助文档",
            description: "聚道云 AI 帮助文档中心",
          }),
        }}
      />
    </>
  );
}
