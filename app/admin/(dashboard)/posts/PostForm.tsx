"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ImageUploader from "../ImageUploader";
import { slugify } from "@/lib/slugify";
import { SPORT_OPTIONS } from "@/lib/categories";

type Category = { id: string; name: string };

type PostData = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  authorName: string;
  sport: string;
  published: boolean;
  categoryId: string;
};

export default function PostForm({
  categories,
  initialPost,
}: {
  categories: Category[];
  initialPost?: PostData;
}) {
  const router = useRouter();
  const isEdit = Boolean(initialPost?.id);

  const [title, setTitle] = useState(initialPost?.title || "");
  const [slug, setSlug] = useState(initialPost?.slug || "");
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || "");
  const [content, setContent] = useState(initialPost?.content || "");
  const [coverImageUrl, setCoverImageUrl] = useState(initialPost?.coverImageUrl || "");
  const [authorName, setAuthorName] = useState(initialPost?.authorName || "");
  const [categoryId, setCategoryId] = useState(initialPost?.categoryId || categories[0]?.id || "");
  const [sport, setSport] = useState(initialPost?.sport || "");
  const [published, setPublished] = useState(initialPost?.published ?? false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleTitleChange(v: string) {
    setTitle(v);
    if (!slugTouched) setSlug(slugify(v));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const payload = {
      title,
      slug: slug || slugify(title),
      excerpt: excerpt || null,
      content,
      coverImageUrl: coverImageUrl || null,
      authorName: authorName || null,
      sport: sport || null,
      categoryId,
      published,
    };

    const res = await fetch(isEdit ? `/api/admin/posts/${initialPost!.id}` : "/api/admin/posts", {
      method: isEdit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSaving(false);

    if (!res.ok) {
      setError("Failed to save post. Check the fields and try again.");
      return;
    }

    router.push("/admin/posts");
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

      <div>
        <label className="block text-sm text-neutral-300 mb-1">Category</label>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm text-neutral-300 mb-1">Sport (optional)</label>
        <select
          value={sport}
          onChange={(e) => setSport(e.target.value)}
          className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
        >
          <option value="">No sport tag</option>
          {SPORT_OPTIONS.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.label}
            </option>
          ))}
          <option value="other">Other</option>
        </select>
        <p className="text-xs text-neutral-500 mt-1">
          Powers the Cricket / Rugby / Football dropdown filters under UK School Sports, UK Club
          Sports, and Sri Lanka Sports.
        </p>
      </div>

      <ImageUploader value={coverImageUrl} onChange={setCoverImageUrl} folder="posts" label="Cover image" />

      <div>
        <label className="block text-sm text-neutral-300 mb-1">Excerpt (short summary)</label>
        <textarea
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          rows={2}
          className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      <div>
        <label className="block text-sm text-neutral-300 mb-1">Content (Markdown supported)</label>
        <textarea
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={10}
          className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      <div>
        <label className="block text-sm text-neutral-300 mb-1">Author name</label>
        <input
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          className="w-full rounded-md bg-neutral-800 border border-neutral-700 px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
        />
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
          {saving ? "Saving..." : isEdit ? "Save changes" : "Create post"}
        </button>
      </div>
    </form>
  );
}
