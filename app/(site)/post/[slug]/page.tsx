import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { prisma } from "@/lib/db";
import { CATEGORY_URL_SLUGS } from "@/lib/categories";

export default async function PostDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.post.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!post || !post.published) notFound();

  await prisma.post.update({ where: { id: post.id }, data: { viewCount: { increment: 1 } } });

  const categoryHref = `/category/${CATEGORY_URL_SLUGS[post.category.slug]}`;

  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      <Link href={categoryHref} className="text-xs font-semibold uppercase tracking-wide text-papare-red">
        {post.category.name}
      </Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold mt-2 leading-tight">{post.title}</h1>
      <div className="flex items-center gap-3 text-sm text-neutral-500 mt-3">
        {post.authorName && <span>By {post.authorName}</span>}
        {post.publishedAt && (
          <span>
            {new Date(post.publishedAt).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        )}
      </div>

      {post.coverImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.coverImageUrl}
          alt={post.title}
          className="w-full aspect-video object-cover rounded-xl mt-6"
        />
      )}

      <div className="prose-papare mt-8 text-neutral-800">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}
