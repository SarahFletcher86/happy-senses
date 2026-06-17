import fs from "fs";
import path from "path";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readingTime: number;
  content: string;
  html: string;
}

interface FrontmatterInput {
  title?: string;
  description?: string;
  date?: string;
  tags?: string | string[];
  readingTime?: number | string;
}

const postsDir = path.join(process.cwd(), "content", "blog");

function normalizeFrontmatterValue(value: string): string {
  const trimmed = value.trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseTagsValue(value: string): string[] {
  const normalized = normalizeFrontmatterValue(value);
  if (!normalized) return [];
  const inner = normalized.replace(/^\[|\]$/g, "");
  return inner
    .split(",")
    .map((tag) => normalizeFrontmatterValue(tag))
    .filter(Boolean);
}

function parseFrontmatter(raw: string): { data: FrontmatterInput; body: string } {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };

  const frontmatterBlock = match[1];
  const body = match[2];

  const data: FrontmatterInput = {};
  let currentKey: string | null = null;
  const tags: string[] = [];

  for (const line of frontmatterBlock.split("\n")) {
    const listItem = line.match(/^\s*-\s*(.+)$/);
    if (currentKey === "tags" && listItem) {
      tags.push(normalizeFrontmatterValue(listItem[1]));
      continue;
    }

    const kv = line.match(/^(\w[\w-]*?):\s*(.*)$/);
    if (!kv) continue;

    const key = kv[1];
    const val = kv[2];
    currentKey = key;

    if (key === "tags") {
      tags.push(...parseTagsValue(val));
    } else {
      (data as Record<string, unknown>)[key] = normalizeFrontmatterValue(val);
    }
  }

  if (tags.length > 0) {
    data.tags = tags;
  }

  return { data, body };
}

function renderMarkdown(md: string): string {
  let html = escapeHtml(md);

  // Code blocks (triple backtick)
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_m, lang, code) => {
    return `<pre class="my-4 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--light-cream)] p-4 text-[13px] leading-relaxed dark:border-[rgba(248,242,229,0.08)] dark:bg-[#1A1F23]"><code>${code.trim()}</code></pre>`;
  });

  // Inline code
  html = html.replace(/`([^`]+)`/g, (_m, code) => {
    return `<code class="rounded-md bg-[var(--light-cream)] px-1.5 py-0.5 text-[13px] dark:bg-[#1F2A2F]">${code}</code>`;
  });

  // Bold
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

  // Italic
  html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");

  // Images
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2" class="my-4 rounded-xl" loading="lazy" />');

  // Links
  html = html.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" class="font-semibold text-[var(--calm-teal)] underline underline-offset-2 decoration-[var(--calm-teal)]/30 hover:decoration-[var(--calm-teal)] dark:text-[#6FCFCE] dark:decoration-[#6FCFCE]/30 dark:hover:decoration-[#6FCFCE]">$1</a>'
  );

  // Headings (process highest first)
  html = html.replace(/^#### (.+)$/gm, '<h4 class="mt-6 mb-2 text-[16px] font-semibold">$1</h4>');
  html = html.replace(/^### (.+)$/gm, '<h3 class="mt-8 mb-3 text-[20px] font-bold">$1</h3>');
  html = html.replace(
    /^## (.+)$/gm,
    '<h2 class="mt-10 mb-4 font-[family-name:var(--font-fraunces)] text-[26px] font-semibold leading-[1.25] text-[var(--charcoal)] dark:text-[#F8F2E5]">$1</h2>'
  );
  html = html.replace(
    /^# (.+)$/gm,
    '<h1 class="mt-10 mb-4 font-[family-name:var(--font-fraunces)] text-[32px] font-semibold leading-[1.2] text-[var(--charcoal)] dark:text-[#F8F2E5]">$1</h1>'
  );

  // Horizontal rules
  html = html.replace(/^---$/gm, '<hr class="my-8 border-[var(--border-subtle)] dark:border-[rgba(248,242,229,0.08)]" />');

  // Unordered lists
  html = html.replace(
    /^(\s*)[*-] (.+)$/gm,
    (_m, indent, content) => {
      const level = Math.floor(indent.length / 2) + 1;
      if (level === 1) return `<li class="mb-1.5">${content}</li>`;
      return `<li class="mb-1.5 ml-6">${content}</li>`;
    }
  );

  // Ordered lists
  html = html.replace(/^\s*\d+\.\s+(.+)$/gm, '<li class="mb-1.5" data-ol="">$1</li>');

  // Wrap consecutive <li> without data-ol in <ul>
  html = html.replace(
    /((?:<li class="mb-1\.5">(?!.*data-ol)[\s\S]*?<\/li>\n?)+)/g,
    '<ul class="my-4 list-disc pl-6 text-[16px] leading-[1.8] text-[var(--charcoal)] dark:text-[#F5EFE5] space-y-0.5">$1</ul>'
  );

  // Wrap consecutive <li data-ol> in <ol>
  html = html.replace(
    /((?:<li class="mb-1\.5" data-ol="">[\s\S]*?<\/li>\n?)+)/g,
    (match) => {
      const clean = match.replace(/ data-ol=""/g, "");
      return `<ol class="my-4 list-decimal pl-6 text-[16px] leading-[1.8] text-[var(--charcoal)] dark:text-[#F5EFE5] space-y-0.5">${clean}</ol>`;
    }
  );

  // Blockquotes
  html = html.replace(
    /^> (.+)$/gm,
    '<blockquote class="my-4 border-l-[3px] border-[var(--calm-teal)] bg-[var(--light-cream)] py-3 pl-5 pr-4 text-[16px] italic leading-[1.7] text-[var(--mid-gray)] dark:border-[#6FCFCE] dark:bg-[#1F2A2F] dark:text-[#C8C0B2]">$1</blockquote>'
  );

  // Merge consecutive blockquotes
  html = html.replace(
    /<\/blockquote>\n<blockquote class="[^"]*">/g,
    '<br />'
  );

  // Paragraphs: wrap non-tag lines
  html = html.replace(
    /^(?!<[a-zA-Z/!])(.+)$/gm,
    (m) => {
      const trimmed = m.trim();
      if (!trimmed) return "";
      return `<p class="mb-4 text-[17px] leading-[1.8] text-[var(--charcoal)] dark:text-[#F5EFE5]">${trimmed}</p>`;
    }
  );

  // Clean up empty paragraphs
  html = html.replace(/<p class="[^"]*"><\/p>/g, "");

  return html;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function parseFilenameToSlug(filename: string): string {
  return filename.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.md$/, "");
}

async function readPost(filePath: string): Promise<BlogPost> {
  const raw = await fs.promises.readFile(filePath, "utf-8");
  const { data, body } = parseFrontmatter(raw);
  const slug = parseFilenameToSlug(path.basename(filePath));

  const title = data.title || slug.replace(/-/g, " ");
  const description = data.description || "";
  const date = data.date || "";
  const tags =
    Array.isArray(data.tags)
      ? data.tags
      : typeof data.tags === "string"
        ? [data.tags]
        : [];
  const readingTime =
    typeof data.readingTime === "number"
      ? data.readingTime
      : typeof data.readingTime === "string"
        ? parseInt(data.readingTime, 10) || 0
        : 0;

  return {
    slug,
    title,
    description,
    date,
    tags,
    readingTime: isNaN(readingTime) ? 0 : readingTime,
    content: body,
    html: renderMarkdown(body),
  };
}

let postsCache: BlogPost[] | null = null;

export async function getAllPosts(): Promise<BlogPost[]> {
  if (postsCache) return postsCache;

  const files = await fs.promises.readdir(postsDir);
  const mdFiles = files.filter((f) => f.endsWith(".md"));

  const posts = await Promise.all(
    mdFiles.map((file) => readPost(path.join(postsDir, file)))
  );

  posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  postsCache = posts;
  return posts;
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const posts = await getAllPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function getAllTags(): Promise<{ tag: string; count: number }[]> {
  const posts = await getAllPosts();
  const tagMap = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.tags) {
      tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1);
    }
  }

  return Array.from(tagMap.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}
