import Link from "next/link";
import { SiteHeader } from "@/components/venues/SiteHeader";
import { SiteFooter } from "@/components/venues/SiteFooter";
import { getAllPosts, getAllTags, type BlogPost } from "@/lib/blog";

export const metadata = {
  title: "The Journal | Happy Senses",
  description:
    "Deeper reads on sensory-friendly living, family outings, and finding calmer spaces — from someone who gets it.",
};

export default async function BlogPage() {
  const [posts, tags] = await Promise.all([getAllPosts(), getAllTags()]);

  const newest = posts.slice(0, 1);
  const rest = posts.slice(1);

  return (
    <main className="min-h-screen">
      <SiteHeader />

      {/* Hero */}
      <section className="bg-[var(--mint)] px-4 pt-16 pb-20 md:pt-24 md:pb-28 dark:bg-[#141A20]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 font-[family-name:var(--font-fraunces)] text-[16px] italic text-[var(--mid-gray)] dark:text-[#ADA590]">
            The Journal
          </p>
          <h1 className="font-[family-name:var(--font-fraunces)] text-[40px] leading-[1.15] font-semibold text-[var(--charcoal)] md:text-[52px] dark:text-[#F8F2E5]">
            Deeper reads when you have time.
          </h1>
          <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-[1.7] text-[var(--mid-gray)] dark:text-[#C8C0B2]">
            Thoughtful writing about sensory-friendly living, family outings, and finding
            calmer spaces — from the person who built this directory.
          </p>
        </div>
      </section>

      {/* All Posts */}
      <section className="bg-[var(--cream)] px-4 py-16 md:py-24 dark:bg-[#1A2024]">
        <div className="mx-auto max-w-3xl">
          {posts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[rgba(44,51,56,0.16)] bg-[var(--light-cream)] p-10 text-center dark:border-[rgba(248,242,229,0.08)] dark:bg-[#1F2A2F]">
              <p className="text-[18px] font-semibold text-[var(--charcoal)] dark:text-[#F8F2E5]">
                Writing soon.
              </p>
              <p className="mt-2 text-[14px] text-[var(--mid-gray)] dark:text-[#ADA590]">
                The first Journal posts are being drafted. Check back soon or subscribe to the
                newsletter for updates.
              </p>
            </div>
          ) : (
            <>
              {/* Newest — hero card */}
              {newest.map((post) => (
                <NewestCard key={post.slug} post={post} />
              ))}

              {/* Rest — list */}
              {rest.length > 0 && (
                <div className="mt-8 border-t border-[var(--border-subtle)] pt-8 dark:border-[rgba(248,242,229,0.08)]">
                  <h2 className="mb-6 font-[family-name:var(--font-fraunces)] text-[24px] font-semibold text-[var(--charcoal)] dark:text-[#F8F2E5]">
                    All Posts
                  </h2>
                  <div className="grid gap-5">
                    {rest.map((post) => (
                      <PostCard key={post.slug} post={post} />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* Tags */}
          {tags.length > 0 && (
            <div className="mt-12 border-t border-[var(--border-subtle)] pt-8 dark:border-[rgba(248,242,229,0.08)]">
              <h2 className="mb-4 font-[family-name:var(--font-fraunces)] text-[20px] font-semibold text-[var(--charcoal)] dark:text-[#F8F2E5]">
                Topics
              </h2>
              <div className="flex flex-wrap gap-2">
                {tags.map(({ tag, count }) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--light-cream)] px-4 py-2 text-[13px] font-medium text-[var(--charcoal)] dark:border-[rgba(248,242,229,0.08)] dark:bg-[#1F2A2F] dark:text-[#F5EFE5]"
                  >
                    {tag}
                    <span className="text-[11px] text-[var(--mid-gray)] dark:text-[#ADA590]">
                      {count}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Newsletter CTA */}
          <div className="mt-14 text-center">
            <p className="text-[15px] text-[var(--mid-gray)] dark:text-[#C8C0B2]">
              Want new posts in your inbox?{" "}
              <Link
                href="/#newsletter"
                className="font-semibold text-[var(--calm-teal)] underline underline-offset-2 hover:opacity-80 dark:text-[#6FCFCE]"
              >
                Subscribe to Quiet Hours
              </Link>
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function NewestCard({ post }: { post: BlogPost }) {
  const tagLabel =
    post.tags.length > 0
      ? `${post.tags[0].charAt(0).toUpperCase() + post.tags[0].slice(1)} · ${post.readingTime} min read`
      : `${post.readingTime} min read`;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-2xl border border-[var(--border-subtle)] bg-[var(--cream)] p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[var(--calm-teal)] hover:shadow-[0_8px_24px_rgba(91,184,183,0.12)] md:p-8 dark:border-[rgba(248,242,229,0.08)] dark:bg-[#232C36] dark:hover:border-[#6FCFCE] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.3)]"
    >
      <span className="mb-3 inline-block text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--calm-teal)] dark:text-[#6FCFCE]">
        {tagLabel}
      </span>
      <h2 className="font-[family-name:var(--font-fraunces)] text-[28px] leading-[1.2] font-semibold text-[var(--charcoal)] transition group-hover:text-[var(--calm-teal)] md:text-[34px] dark:text-[#F8F2E5] dark:group-hover:text-[#6FCFCE]">
        {post.title}
      </h2>
      <p className="mt-4 max-w-[600px] text-[16px] leading-[1.7] text-[var(--mid-gray)] dark:text-[#C8C0B2]">
        {post.description}
      </p>
      <p className="mt-5 text-[13px] font-medium text-[var(--mid-gray)] dark:text-[#ADA590]">
        {formatDate(post.date)}
      </p>
    </Link>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  const tagLabel =
    post.tags.length > 0
      ? `${post.tags[0].charAt(0).toUpperCase() + post.tags[0].slice(1)} · ${post.readingTime} min read`
      : `${post.readingTime} min read`;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-2xl border border-[var(--border-subtle)] bg-[var(--cream)] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[var(--calm-teal)] hover:shadow-[0_8px_24px_rgba(91,184,183,0.08)] dark:border-[rgba(248,242,229,0.08)] dark:bg-[#232C36] dark:hover:border-[#6FCFCE] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.3)]"
    >
      <span className="mb-2 inline-block text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--calm-teal)] dark:text-[#6FCFCE]">
        {tagLabel}
      </span>
      <h3 className="text-[18px] font-bold leading-[1.35] text-[var(--charcoal)] transition group-hover:text-[var(--calm-teal)] dark:text-[#FBF5E5] dark:group-hover:text-[#6FCFCE]">
        {post.title}
      </h3>
      <p className="mt-2 text-[14px] leading-[1.6] text-[var(--mid-gray)] dark:text-[#C8C0B2]">
        {post.description}
      </p>
      <p className="mt-3 text-[13px] font-medium text-[var(--mid-gray)] dark:text-[#ADA590]">
        {formatDate(post.date)}
      </p>
    </Link>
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
