"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ImageUploader from "../ImageUploader";
import { slugify } from "@/lib/slugify";

type GalleryImageData = { imageUrl: string; caption: string; photographerCredit: string };

type GalleryData = {
  id?: string;
  title: string;
  slug: string;
  school: string;
  team: string;
  eventDate: string;
  coverImageUrl: string;
  published: boolean;
  images: GalleryImageData[];
};

export default function GalleryForm({ initialGallery }: { initialGallery?: GalleryData }) {
  const router = useRouter();
  const isEdit = Boolean(initialGallery?.id);

  const [title, setTitle] = useState(initialGallery?.title || "");
  const [slug, setSlug] = useState(initialGallery?.slug || "");
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [school, setSchool] = useState(initialGallery?.school || "");
  const [team, setTeam] = useState(initialGallery?.team || "");
  const [eventDate, setEventDate] = useState(initialGallery?.eventDate || "");
  const [coverImageUrl, setCoverImageUrl] = useState(initialGallery?.coverImageUrl || "");
  const [published, setPublished] = useState(initialGallery?.published ?? false);
  const [images, setImages] = useState<GalleryImageData[]>(initialGallery?.images || []);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleTitleChange(v: string) {
    setTitle(v);
    if (!slugTouched) setSlug(slugify(v));
  }

  function addImage(url: string) {
    setImages((prev) => [...prev, { imageUrl: url, caption: "", photographerCredit: "" }]);
  }

  function updateImage(index: number, field: keyof GalleryImageData, value: string) {
    setImages((prev) => prev.map((img, i) => (i === index ? { ...img, [field]: value } : img)));
  }

  function removeImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const payload = {
      title,
      slug: slug || slugify(title),
      school: school || null,
      team: team || null,
      eventDate: eventDate || null,
      coverImageUrl: coverImageUrl || images[0]?.imageUrl || null,
      published,
      images,
    };

    const res = await fetch(
      isEdit ? `/api/admin/galleries/${initialGallery!.id}` : "/api/admin/galleries",
      {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    setSaving(false);

    if (!res.ok) {
      setError("Failed to save gallery. Check the fields and try again.");
      return;
    }

    router.push("/admin/galleries");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
      {error && (
        <p className="text-sm text-red-500 bg-red-950/50 border border-red-900 rounded-md px-3 py-2">
          {error}
        </p>
      )}

      <div>
        <label className="block text-sm text-neutral-300 mb-1">Title</label>
        <input
          required
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      <div>
        <label className="block text-sm text-neutral-300 mb-1">Slug (URL)</label>
        <input
          required
          value={slug}
          onChange={(e) => {
            setSlugTouched(true);
            setSlug(slugify(e.target.value));
          }}
          className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-neutral-300 mb-1">School</label>
          <input
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>
        <div>
          <label className="block text-sm text-neutral-300 mb-1">Team / Club</label>
          <input
            value={team}
            onChange={(e) => setTeam(e.target.value)}
            className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm text-neutral-300 mb-1">Event date</label>
        <input
          type="date"
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
          className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      <ImageUploader value={coverImageUrl} onChange={setCoverImageUrl} folder="galleries" label="Cover image" />

      <div>
        <p className="text-sm text-neutral-300 mb-2">Gallery images</p>
        <div className="space-y-3">
          {images.map((img, i) => (
            <div key={i} className="flex gap-3 items-start bg-neutral-900 border border-neutral-800 rounded-md p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.imageUrl} alt="" className="w-20 h-16 object-cover rounded" />
              <div className="flex-1 space-y-2">
                <input
                  placeholder="Caption"
                  value={img.caption}
                  onChange={(e) => updateImage(i, "caption", e.target.value)}
                  className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-2 py-1 text-white text-xs"
                />
                <input
                  placeholder="Photographer credit"
                  value={img.photographerCredit}
                  onChange={(e) => updateImage(i, "photographerCredit", e.target.value)}
                  className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-2 py-1 text-white text-xs"
                />
              </div>
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="text-red-500 hover:text-red-400 text-xs"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3">
          <ImageUploader value={null} onChange={addImage} folder="galleries" label="Add another image" />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-neutral-300">
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
          className="rounded border-neutral-700 bg-neutral-800"
        />
        Published (visible on the public site)
      </label>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-red-700 hover:bg-red-600 disabled:opacity-50 text-white text-sm font-medium rounded-md px-4 py-2 transition-colors"
        >
          {saving ? "Saving..." : isEdit ? "Save changes" : "Create gallery"}
        </button>
      </div>
    </form>
  );
}
