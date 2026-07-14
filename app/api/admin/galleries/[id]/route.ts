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

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const gallery = await prisma.gallery.findUnique({ where: { id }, include: { images: true } });
  if (!gallery) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ gallery });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const parsed = gallerySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { images, eventDate, ...rest } = parsed.data;

  const gallery = await prisma.$transaction(async (tx) => {
    if (images) {
      await tx.galleryImage.deleteMany({ where: { galleryId: id } });
    }
    return tx.gallery.update({
      where: { id },
      data: {
        ...rest,
        eventDate: eventDate ? new Date(eventDate) : null,
        images: images?.length ? { create: images } : undefined,
      },
      include: { images: true },
    });
  });

  return NextResponse.json({ gallery });
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await prisma.gallery.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
