import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const docsDir = path.join(process.cwd(), "content/docs");
const blogDir = path.join(process.cwd(), "content/blog");

export interface DocMeta {
  slug: string;
  title: string;
  description: string;
  category: string;
  order: number;
}

export interface BlogMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  author: string;
}

function getMarkdownFiles(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
}

export function getAllDocs(): DocMeta[] {
  const files = getMarkdownFiles(docsDir);
  return files
    .map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const content = fs.readFileSync(path.join(docsDir, filename), "utf-8");
      const { data } = matter(content);
      return {
        slug,
        title: (data.title as string) || slug,
        description: (data.description as string) || "",
        category: (data.category as string) || "general",
        order: (data.order as number) || 99,
      };
    })
    .sort((a, b) => a.order - b.order);
}

export async function getDocBySlug(slug: string) {
  const filePath = path.join(docsDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const content = fs.readFileSync(filePath, "utf-8");
  const { data, content: markdown } = matter(content);
  const result = await remark().use(html).process(markdown);
  return {
    meta: {
      slug,
      title: (data.title as string) || slug,
      description: (data.description as string) || "",
      category: (data.category as string) || "general",
      order: (data.order as number) || 99,
    },
    contentHtml: result.toString(),
  };
}

export function getAllBlogPosts(): BlogMeta[] {
  const files = getMarkdownFiles(blogDir);
  return files
    .map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const content = fs.readFileSync(path.join(blogDir, filename), "utf-8");
      const { data } = matter(content);
      return {
        slug,
        title: (data.title as string) || slug,
        description: (data.description as string) || "",
        date: (data.date as string) || "2024-01-01",
        tags: (data.tags as string[]) || [],
        author: (data.author as string) || "聚道云团队",
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getBlogPostBySlug(slug: string) {
  const filePath = path.join(blogDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const content = fs.readFileSync(filePath, "utf-8");
  const { data, content: markdown } = matter(content);
  const result = await remark().use(html).process(markdown);
  return {
    meta: {
      slug,
      title: (data.title as string) || slug,
      description: (data.description as string) || "",
      date: (data.date as string) || "2024-01-01",
      tags: (data.tags as string[]) || [],
      author: (data.author as string) || "聚道云团队",
    },
    contentHtml: result.toString(),
  };
}

export function getDocsNavigation() {
  const docs = getAllDocs();
  const categories: Record<string, DocMeta[]> = {};
  docs.forEach((doc) => {
    if (!categories[doc.category]) categories[doc.category] = [];
    categories[doc.category].push(doc);
  });
  return categories;
}
