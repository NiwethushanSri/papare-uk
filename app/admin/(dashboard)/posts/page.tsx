import Link from "next/link";
import { prisma } from "@/lib/db";
import DeletePostButton from "./DeletePostButton";

export default async function AdminPostsPage() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Posts</h1>
        <Link
          href="/admin/posts/new"
          className="bg-red-700 hover:bg-red-600 text-white text-sm font-medium rounded-md px-4 py-2 transition-colors"
        >
          + New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-neutral-500 text-sm">No posts yet.</p>
      ) : (
        <div className="border border-neutral-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-neutral-900 text-neutral-400">
              <tr>
                <th className="text-left font-medium px-4 py-3">Title</th>
                <th className="text-left font-medium px-4 py-3">Category</th>
                <th className="text-left font-medium px-4 py-3">Status</th>
                <th className="text-right font-medium px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-neutral-900/50">
                  <td className="px-4 py-3">{post.title}</td>
                  <td className="px-4 py-3 text-neutral-400">{post.category.name}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        post.published
                          ? "bg-green-950 text-green-400 border border-green-900"
                          : "bg-neutral-800 text-neutral-400 border border-neutral-700"
                      }`}
                    >
                      {post.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-4">
                    <Link href={`/admin/posts/${post.id}`} className="text-neutral-300 hover:text-white text-sm">
                      Edit
                    </Link>
                    <DeletePostButton id={post.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
