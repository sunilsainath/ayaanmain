import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureMediaTable } from "@/lib/media";

// Public: active YouTube links for the home page "Ayaan Media" section.
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureMediaTable();
    const list = await prisma.mediaVideo.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    return NextResponse.json(list, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json([], { headers: { "Cache-Control": "no-store" } });
  }
}
