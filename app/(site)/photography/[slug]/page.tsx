import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";

export default async function GalleryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const gallery = await prisma.gallery.findUnique({
    where: { slug },
    include: { images: { orderBy: { createdAt: "asc" } } },
  });

  if (!gallery || !gallery.published) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold">{gallery.title}</h1>
      <p className="text-neutral-500 mt-1">
        {[gallery.school, gallery.team].filter(Boolean).join(" · ")}
        {gallery.eventDate &&
          ` · ${new Date(gallery.eventDate).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}`}
      </p>

      {gallery.images.length === 0 ? (
        <p className="text-neutral-500 mt-8">No images in this gallery yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
          {gallery.images.map((image) => (
            <figure key={image.id} className="rounded-lg overflow-hidden bg-neutral-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image.imageUrl} alt={image.caption || gallery.title} className="w-full h-auto" />
              {(image.caption || image.photographerCredit) && (
                <figcaption className="text-xs text-neutral-500 px-2 py-2">
                  {image.caption}
                  {image.photographerCredit && (
                    <span className="block text-neutral-400 mt-0.5">Photo: {image.photographerCredit}</span>
                  )}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
