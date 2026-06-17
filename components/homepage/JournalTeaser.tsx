import Link from 'next/link';
import type { BlogPost } from '@/lib/blog';

interface JournalTeaserProps {
  posts: BlogPost[];
}

export function JournalTeaser({ posts }: JournalTeaserProps) {
  const teaserPosts = posts.slice(0, 3);

  if (teaserPosts.length === 0) {
    return null;
  }

  return (
    <section className="bg-[var(--mint)] px-4 py-20 md:py-28 dark:bg-[#141A20]">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-center text-[13px] font-semibold uppercase tracking-[0.15em] text-[var(--mid-gray)] dark:text-[#9AA8A6]">
          From The Journal
        </p>
        <h2 className="text-center font-[family-name:var(--font-fraunces)] text-[32px] leading-[1.2] font-semibold text-[var(--charcoal)] md:text-[38px] dark:text-[#F8F2E5]">
          Deeper reads when you have time.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {teaserPosts.map((post) => {
            const tagLine = [
              post.tags.length > 0
                ? post.tags[0].charAt(0).toUpperCase() + post.tags[0].slice(1)
                : '',
              `${post.readingTime} min read`,
            ]
              .filter(Boolean)
              .join(' · ');

            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--cream)] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[var(--calm-teal)] hover:shadow-[0_8px_24px_rgba(91,184,183,0.08)] dark:border-[rgba(248,242,229,0.08)] dark:bg-[#232C36] dark:hover:border-[#6FCFCE] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.3)]"
              >
                <span className="mb-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--calm-teal)] dark:text-[#6FCFCE]">
                  {tagLine}
                </span>
                <h3 className="text-[17px] font-bold leading-[1.35] text-[var(--charcoal)] transition group-hover:text-[var(--calm-teal)] dark:text-[#FBF5E5] dark:group-hover:text-[#6FCFCE]">
                  {post.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--mid-gray)] dark:text-[#C8C0B2]">
                  {post.description}
                </p>
                <p className="mt-auto pt-4 text-[13px] font-medium text-[var(--mid-gray)] dark:text-[#ADA590]">
                  {formatDate(post.date)}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
