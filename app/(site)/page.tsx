import Link from "next/link";
import { prisma } from "@/lib/db";
import PostCard from "./PostCard";

export default async function HomePage() {
  const [latestPosts, latestGalleries] = await Promise.all([
    prisma.post.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 9,
      include: { category: true },
    }),
    prisma.gallery.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 4,
      include: { images: { take: 1 } },
    }),
  ]);

  const [featured, ...rest] = latestPosts;

  return (
    <div>
      <section className="bg-papare-red-dark text-white">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold">Papare UK Sports Hub</h1>
          <p className="text-white/80 mt-2 max-w-xl">
            School & club sports across the UK, Sri Lanka domestic sports, diaspora community events,
            and original sports photography.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {latestPosts.length === 0 ? (
          <p className="text-neutral-500 text-center py-20">
            No published stories yet. Check back soon, or head to{" "}
            <Link href="/admin/login" className="text-papare-red underline">
              the admin panel
            </Link>{" "}
            to publish your first post.
          </p>
        ) : (
          <>
            {featured && (
              <Link href={`/post/${featured.slug}`} className="group block mb-10">
                <div className="aspect-[21/9] rounded-xl overflow-hidden bg-neutral-200">
                  {featured.coverImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featured.coverImageUrl}
                      alt={featured.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-400">
                      Papare UK
                    </div>
                  )}
                </div>
                <span className="text-xs font-semibold uppercase tracking-wide text-papare-red mt-4 block">
                  {featured.category.name}
                </span>
                <h2 className="text-2xl font-extrabold mt-1 group-hover:text-papare-red transition-colors">
                  {featured.title}
                </h2>
                {featured.excerpt && <p className="text-neutral-500 mt-1">{featured.excerpt}</p>}
              </Link>
            )}

            {rest.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {rest.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </>
        )}

        {latestGalleries.length > 0 && (
          <section className="mt-16">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-extrabold">Latest Photo Galleries</h2>
              <Link href="/photography" className="text-sm text-papare-red font-medium hover:underline">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {latestGalleries.map((gallery) => (
                <Link key={gallery.id} href={`/photography/${gallery.slug}`} className="group block">
                  <div className="aspect-square rounded-lg overflow-hidden bg-neutral-200">
                    {(gallery.coverImageUrl || gallery.images[0]?.imageUrl) && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={gallery.coverImageUrl || gallery.images[0]?.imageUrl}
                        alt={gallery.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <p className="text-sm font-semibold mt-2 group-hover:text-papare-red transition-colors">
                    {gallery.title}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
