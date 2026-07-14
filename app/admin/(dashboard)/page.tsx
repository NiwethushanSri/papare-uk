import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function AdminDashboardPage() {
  const [postCount, publishedPostCount, galleryCount, publishedGalleryCount] = await Promise.all([
    prisma.post.count(),
    prisma.post.count({ where: { published: true } }),
    prisma.gallery.count(),
    prisma.gallery.count({ where: { published: true } }),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
          <p className="text-neutral-400 text-sm">Posts</p>
          <p className="text-3xl font-bold mt-1">{postCount}</p>
          <p className="text-neutral-500 text-xs mt-1">{publishedPostCount} published</p>
        </div>
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
          <p className="text-neutral-400 text-sm">Photo galleries</p>
          <p className="text-3xl font-bold mt-1">{galleryCount}</p>
          <p className="text-neutral-500 text-xs mt-1">{publishedGalleryCount} published</p>
        </div>
      </div>
      <div className="flex gap-3">
        <Link
          href="/admin/posts/new"
          className="bg-red-700 hover:bg-red-600 text-white text-sm font-medium rounded-md px-4 py-2 transition-colors"
        >
          + New Post
        </Link>
        <Link
          href="/admin/galleries/new"
          className="bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-medium rounded-md px-4 py-2 transition-colors"
        >
          + New Gallery
        </Link>
      </div>
    </div>
  );
}
