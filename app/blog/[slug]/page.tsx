import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/venues/SiteHeader";
import { SiteFooter } from "@/components/venues/SiteFooter";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: `${post.title} | Happy Senses Journal`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const tagLine = [
    post.tags.length > 0
      ? post.tags[0].charAt(0).toUpperCase() + post.tags[0].slice(1)
      : "",
    `${post.readingTime} min read`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <main className="min-h-screen">
      <SiteHeader />

      <article className="bg-[var(--mint)] px-4 pb-20 md:pb-28 dark:bg-[#141A20]">
        <div className="mx-auto max-w-2xl pt-16 md:pt-24">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--mid-gray)] transition hover:text-[var(--calm-teal)] dark:text-[#ADA590] dark:hover:text-[#6FCFCE]"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to The Journal
          </Link>

          <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--calm-teal)] dark:text-[#6FCFCE]">
            {tagLine}
          </p>

          <h1 className="font-[family-name:var(--font-fraunces)] text-[36px] leading-[1.15] font-semibold text-[var(--charcoal)] md:text-[44px] dark:text-[#F8F2E5]">
            {post.title}
          </h1>

          <p className="mt-4 text-[17px] leading-[1.7] text-[var(--mid-gray)] dark:text-[#C8C0B2]">
            {post.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-[14px] font-medium text-[var(--mid-gray)] dark:text-[#ADA590]">
            <span>{formatDate(post.date)}</span>
            {post.tags.length > 0 && (
              <>
                <span className="text-[var(--border-subtle)] dark:text-[rgba(248,242,229,0.15)]">
                  ·
                </span>
                <span>{post.tags.join(", ")}</span>
              </>
            )}
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-2xl">
          <div
            className="blog-content prose-custom"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
        </div>

        <div className="mx-auto mt-14 max-w-2xl border-t border-[var(--border-subtle)] pt-8 dark:border-[rgba(248,242,229,0.08)]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--charcoal)] transition hover:text-[var(--calm-teal)] dark:text-[#F5EFE5] dark:hover:text-[#6FCFCE]"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              More from The Journal
            </Link>
            <Link
              href="/directory"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--calm-teal)] transition hover:opacity-80 dark:text-[#6FCFCE]"
            >
              Browse the directory
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
