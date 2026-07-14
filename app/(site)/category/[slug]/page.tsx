import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { dbSlugFromUrl, SPORT_OPTIONS, sportLabel } from "@/lib/categories";
import PostCard from "../../PostCard";

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sport?: string }>;
}) {
  const { slug } = await params;
  const { sport } = await searchParams;
  const dbSlug = dbSlugFromUrl(slug);
  if (!dbSlug) notFound();

  const category = await prisma.category.findUnique({ where: { slug: dbSlug as never } });
  if (!category) notFound();

  const activeSport = SPORT_OPTIONS.find((s) => s.slug === sport)?.slug;

  const posts = await prisma.post.findMany({
    where: {
      categoryId: category.id,
      published: true,
      ...(activeSport ? { sport: activeSport as never } : {}),
    },
    orderBy: { publishedAt: "desc" },
    include: { category: true },
  });

  const sportsInCategory = await prisma.post.findMany({
    where: { categoryId: category.id, published: true, sport: { not: null } },
    select: { sport: true },
    distinct: ["sport"],
  });
  const availableSports = SPORT_OPTIONS.filter((s) =>
    sportsInCategory.some((p) => p.sport === s.slug)
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold mb-2">{category.name}</h1>
      {activeSport && (
        <p className="text-neutral-500 mb-6">Filtered by {sportLabel(activeSport)}</p>
      )}

      {availableSports.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <Link
            href={`/category/${slug}`}
            className={`text-xs font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full border ${
              !activeSport
                ? "bg-papare-red text-white border-papare-red"
                : "text-neutral-600 border-neutral-300 hover:border-papare-red hover:text-papare-red"
            }`}
          >
            All
          </Link>
          {availableSports.map((s) => (
            <Link
              key={s.slug}
              href={`/category/${slug}?sport=${s.slug}`}
              className={`text-xs font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full border ${
                activeSport === s.slug
                  ? "bg-papare-red text-white border-papare-red"
                  : "text-neutral-600 border-neutral-300 hover:border-papare-red hover:text-papare-red"
              }`}
            >
              {s.label}
            </Link>
          ))}
        </div>
      )}

      {posts.length === 0 ? (
        <p className="text-neutral-500">
          {activeSport ? "No stories for this sport yet." : "No stories in this section yet."}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
