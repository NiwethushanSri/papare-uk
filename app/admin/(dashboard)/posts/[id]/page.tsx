import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import PostForm from "../PostForm";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [post, categories] = await Promise.all([
    prisma.post.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!post) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Edit Post</h1>
      <PostForm
        categories={categories}
        initialPost={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt || "",
          content: post.content,
          coverImageUrl: post.coverImageUrl || "",
          authorName: post.authorName || "",
          sport: post.sport || "",
          published: post.published,
          categoryId: post.categoryId,
        }}
      />
    </div>
  );
}
