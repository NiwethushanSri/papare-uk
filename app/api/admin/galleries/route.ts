import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const gallerySchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  school: z.string().optional().nullable(),
  team: z.string().optional().nullable(),
  eventDate: z.string().optional().nullable(),
  coverImageUrl: z.string().optional().nullable(),
  published: z.boolean().optional(),
  images: z
    .array(
      z.object({
        imageUrl: z.string().min(1),
        caption: z.string().optional().nullable(),
        photographerCredit: z.string().optional().nullable(),
      })
    )
    .optional(),
});

export async function GET() {
  const galleries = await prisma.gallery.findMany({
    orderBy: { createdAt: "desc" },
    include: { images: true },
  });
  return NextResponse.json({ galleries });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = gallerySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { images, eventDate, ...rest } = parsed.data;

  const gallery = await prisma.gallery.create({
    data: {
      ...rest,
      eventDate: eventDate ? new Date(eventDate) : null,
      images: images?.length ? { create: images } : undefined,
    },
    include: { images: true },
  });

  return NextResponse.json({ gallery }, { status: 201 });
}
