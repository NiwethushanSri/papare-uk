import Link from "next/link";
import { prisma } from "@/lib/db";
import PostCard from "./PostCard";
import FixtureTicker from "./FixtureTicker";

export default async function HomePage() {
  const [heroPosts, latestPosts, mostRead, latestGalleries, upcomingFixtures, recentResults] = await Promise.all([
    prisma.post.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 3,
      include: { category: true },
    }),
    prisma.post.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      skip: 3,
      take: 6,
      include: { category: true },
    }),
    prisma.post.findMany({
      where: { published: true },
      orderBy: { viewCount: "desc" },
      take: 5,
    }),
    prisma.gallery.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 4,
      include: { images: { take: 1 } },
    }),
    prisma.fixture.findMany({
      where: { published: true, status: { in: ["upcoming", "live"] } },
      orderBy: { matchDate: "asc" },
      take: 5,
    }),
    prisma.fixture.findMany({
      where: { published: true, status: "full_time" },
      orderBy: { matchDate: "desc" },
      take: 5,
    }),
  ]);

  const fixtures = [...upcomingFixtures, ...recentResults];

  const [hero, ...sideStories] = heroPosts;

  return (
    <div>
      <FixtureTicker fixtures={fixtures} />
      {!hero ? (
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <p className="text-neutral-500">
            No published stories yet. Head to{" "}
            <Link href="/admin/login" className="text-papare-red underline">
              the admin panel
            </Link>{" "}
            to publish your first post.
          </p>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Link href={`/post/${hero.slug}`} className="group block lg:col-span-2">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-neutral-200">
                {hero.coverImageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={hero.coverImageUrl}
                    alt={hero.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-400">
                    Papare UK
                  </div>
                )}
                <span className="absolute bottom-0 left-0 bg-papare-red text-white text-xs font-bold uppercase tracking-wide px-3 py-1.5">
                  {hero.category.name}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold mt-4 leading-tight group-hover:text-papare-red transition-colors">
                {hero.title}
              </h1>
              {hero.excerpt && <p className="text-neutral-500 mt-2">{hero.excerpt}</p>}
            </Link>

            <div className="flex flex-col gap-5">
              {sideStories.map((post) => (
                <Link key={post.id} href={`/post/${post.slug}`} className="group flex gap-3">
                  <div className="relative w-28 aspect-square rounded-lg overflow-hidden bg-neutral-200 shrink-0">
                    {post.coverImageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.coverImageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wide text-papare-red">
                      {post.category.name}
                    </span>
                    <h3 className="font-bold text-sm leading-snug mt-0.5 group-hover:text-papare-red transition-colors">
                      {post.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {latestPosts.length > 0 && (
            <section className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2">
                <h2 className="text-lg font-extrabold uppercase tracking-wide border-l-4 border-papare-red pl-3 mb-6">
                  Latest News
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {latestPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </div>

              {mostRead.length > 0 && (
                <aside>
                  <h2 className="text-lg font-extrabold uppercase tracking-wide border-l-4 border-papare-red pl-3 mb-6">
                    Most Read
                  </h2>
                  <ol className="space-y-4">
                    {mostRead.map((post, i) => (
                      <li key={post.id}>
                        <Link href={`/post/${post.slug}`} className="group flex gap-3 items-start">
                          <span className="text-2xl font-extrabold text-neutral-200 leading-none w-6 shrink-0">
                            {i + 1}
                          </span>
                          <div>
                            <h4 className="text-sm font-semibold leading-snug group-hover:text-papare-red transition-colors">
                              {post.title}
                            </h4>
                            {post.publishedAt && (
                              <p className="text-xs text-neutral-400 mt-1">
                                {new Date(post.publishedAt).toLocaleDateString("en-GB", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </p>
                            )}
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </aside>
              )}
            </section>
          )}

          {latestGalleries.length > 0 && (
            <section className="mt-14">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-extrabold uppercase tracking-wide border-l-4 border-papare-red pl-3">
                  Photography
                </h2>
                <Link href="/photography" className="text-sm text-papare-red font-semibold hover:underline">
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
      )}
    </div>
  );
}
