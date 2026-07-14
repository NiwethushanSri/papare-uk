import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { dbSlugFromUrl } from "@/lib/categories";
import PostCard from "../../PostCard";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dbSlug = dbSlugFromUrl(slug);
  if (!dbSlug) notFound();

  const category = await prisma.category.findUnique({ where: { slug: dbSlug as never } });
  if (!category) notFound();

  const posts = await prisma.post.findMany({
    where: { categoryId: category.id, published: true },
    orderBy: { publishedAt: "desc" },
    include: { category: true },
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold mb-8">{category.name}</h1>
      {posts.length === 0 ? (
        <p className="text-neutral-500">No stories in this section yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
