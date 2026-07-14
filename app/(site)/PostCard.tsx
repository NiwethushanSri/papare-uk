import Link from "next/link";

export default function PostCard({
  post,
}: {
  post: {
    slug: string;
    title: string;
    excerpt: string | null;
    coverImageUrl: string | null;
    authorName?: string | null;
    publishedAt: Date | null;
    category: { name: string };
  };
}) {
  return (
    <Link href={`/post/${post.slug}`} className="group block">
      <div className="relative aspect-video rounded-lg overflow-hidden bg-neutral-200">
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
        <span className="absolute bottom-0 left-0 bg-neutral-950/85 text-white text-[11px] font-bold uppercase tracking-wide px-2 py-1">
          {post.category.name}
        </span>
      </div>
      <div className="mt-3">
        <h3 className="font-bold text-neutral-900 leading-snug group-hover:text-papare-red transition-colors">
          {post.title}
        </h3>
        {post.excerpt && <p className="text-sm text-neutral-500 mt-1 line-clamp-2">{post.excerpt}</p>}
        <div className="flex items-center gap-2 text-xs text-neutral-400 mt-2">
          {post.authorName && <span>{post.authorName}</span>}
          {post.authorName && post.publishedAt && <span>·</span>}
          {post.publishedAt && (
            <span>
              {new Date(post.publishedAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
