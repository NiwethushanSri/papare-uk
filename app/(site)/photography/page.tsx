import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function PhotographyPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  const galleries = await prisma.gallery.findMany({
    where: {
      published: true,
      ...(q
        ? {
            OR: [
              { title: { contains: q, mode: "insensitive" } },
              { school: { contains: q, mode: "insensitive" } },
              { team: { contains: q, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    orderBy: { createdAt: "desc" },
    include: { images: { take: 1 } },
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold mb-2">Photography</h1>
      <p className="text-neutral-500 mb-6">
        Original match-day photo galleries. Search by school, team, or event name.
      </p>

      <form className="mb-8">
        <input
          type="text"
          name="q"
          defaultValue={q || ""}
          placeholder="Search by school, team, or event..."
          className="w-full max-w-md rounded-md border border-neutral-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-papare-red"
        />
      </form>

      {galleries.length === 0 ? (
        <p className="text-neutral-500">
          {q ? `No galleries found for "${q}".` : "No photo galleries published yet."}
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {galleries.map((gallery) => (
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
              <p className="text-xs text-neutral-500">
                {[gallery.school, gallery.team].filter(Boolean).join(" · ")}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
