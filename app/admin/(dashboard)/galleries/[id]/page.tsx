import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import GalleryForm from "../GalleryForm";

export default async function EditGalleryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const gallery = await prisma.gallery.findUnique({ where: { id }, include: { images: true } });

  if (!gallery) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Edit Gallery</h1>
      <GalleryForm
        initialGallery={{
          id: gallery.id,
          title: gallery.title,
          slug: gallery.slug,
          school: gallery.school || "",
          team: gallery.team || "",
          eventDate: gallery.eventDate ? gallery.eventDate.toISOString().slice(0, 10) : "",
          coverImageUrl: gallery.coverImageUrl || "",
          published: gallery.published,
          images: gallery.images.map((img) => ({
            imageUrl: img.imageUrl,
            caption: img.caption || "",
            photographerCredit: img.photographerCredit || "",
          })),
        }}
      />
    </div>
  );
}
