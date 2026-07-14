import { prisma } from "@/lib/db";
import PostForm from "../PostForm";

export default async function NewPostPage() {
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">New Post</h1>
      <PostForm categories={categories} />
    </div>
  );
}
