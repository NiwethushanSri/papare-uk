import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const SPORT_VALUES = ["cricket", "rugby", "football", "netball", "athletics", "hockey", "basketball", "other"] as const;

const postSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  excerpt: z.string().optional().nullable(),
  content: z.string().min(1),
  coverImageUrl: z.string().optional().nullable(),
  authorName: z.string().optional().nullable(),
  sport: z.enum(SPORT_VALUES).optional().nullable(),
  published: z.boolean().optional(),
  categoryId: z.string().min(1),
});

export async function GET() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });
  return NextResponse.json({ posts });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = postSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;

  const post = await prisma.post.create({
    data: {
      ...data,
      publishedAt: data.published ? new Date() : null,
    },
  });

  return NextResponse.json({ post }, { status: 201 });
}
