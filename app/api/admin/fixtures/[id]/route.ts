import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const SPORT_VALUES = ["cricket", "rugby", "football", "netball", "athletics", "hockey", "basketball", "other"] as const;
const STATUS_VALUES = ["upcoming", "live", "full_time"] as const;

const fixtureSchema = z.object({
  sport: z.enum(SPORT_VALUES),
  competition: z.string().optional().nullable(),
  teamAName: z.string().min(1),
  teamBName: z.string().min(1),
  teamAScore: z.number().int().optional().nullable(),
  teamBScore: z.number().int().optional().nullable(),
  status: z.enum(STATUS_VALUES),
  matchDate: z.string().min(1),
  venue: z.string().optional().nullable(),
  published: z.boolean().optional(),
});

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const fixture = await prisma.fixture.findUnique({ where: { id } });
  if (!fixture) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ fixture });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const parsed = fixtureSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const existing = await prisma.fixture.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const { matchDate, ...rest } = parsed.data;

  const fixture = await prisma.fixture.update({
    where: { id },
    data: {
      ...rest,
      matchDate: new Date(matchDate),
    },
  });

  return NextResponse.json({ fixture });
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await prisma.fixture.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
