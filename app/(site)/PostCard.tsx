import Link from "next/link";

export default function PostCard({
  post,
}: {
  post: {
    slug: string;
    title: string;
    excerpt: string | null;
    coverImageUrl: string | null;
    publishedAt: Date | null;
    category: { name: string };
  };
}) {
  return (
    <Link href={`/post/${post.slug}`} className="group block">
      <div className="aspect-video rounded-lg overflow-hidden bg-neutral-200">
        {post.coverImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-neutral-400 text-sm">
            Papare UK
          </div>
        )}
      </div>
      <div className="mt-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-papare-red">
          {post.category.name}
        </span>
        <h3 className="font-bold text-neutral-900 mt-1 leading-snug group-hover:text-papare-red transition-colors">
          {post.title}
        </h3>
        {post.excerpt && <p className="text-sm text-neutral-500 mt-1 line-clamp-2">{post.excerpt}</p>}
        {post.publishedAt && (
          <p className="text-xs text-neutral-400 mt-2">
            {new Date(post.publishedAt).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        )}
      </div>
    </Link>
  );
}
