import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";
import { ensureMediaTable, isYouTubeUrl } from "@/lib/media";
import { audit } from "@/lib/identifiers";

export async function GET(req: NextRequest) {
  const auth = await requireAdminSession(req, ["super_admin"]);
  if (auth.error) return auth.error;
  try {
    await ensureMediaTable();
    const list = await prisma.mediaVideo.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    return NextResponse.json(list, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json([], { headers: { "Cache-Control": "no-store" } });
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminSession(req, ["super_admin"]);
  if (auth.error) return auth.error;
  const body = await req.json();
  const url = String(body.url || "").trim();
  if (!url) return NextResponse.json({ error: "YouTube link required" }, { status: 400 });
  if (!isYouTubeUrl(url)) return NextResponse.json({ error: "Paste a YouTube link (youtube.com or youtu.be)" }, { status: 400 });

  await ensureMediaTable();
  const data = {
    title: String(body.title || "").trim().slice(0, 160),
    url: url.slice(0, 600),
    active: body.active === undefined ? true : !!body.active,
    sortOrder: Number.isFinite(Number(body.sortOrder)) ? Math.round(Number(body.sortOrder)) : 0,
  };

  try {
    if (body.id) {
      const updated = await prisma.mediaVideo.update({ where: { id: String(body.id) }, data });
      await audit("media", updated.id, String(auth.session.username || "admin"), "media_updated", updated.title || updated.url);
      return NextResponse.json(updated);
    }
    const created = await prisma.mediaVideo.create({ data });
    await audit("media", created.id, String(auth.session.username || "admin"), "media_created", created.title || created.url);
    return NextResponse.json(created);
  } catch {
    return NextResponse.json({ error: "Could not save the link" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminSession(req, ["super_admin"]);
  if (auth.error) return auth.error;
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
  await ensureMediaTable();
  try {
    await prisma.mediaVideo.delete({ where: { id } });
    await audit("media", id, String(auth.session.username || "admin"), "media_deleted");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not delete the link" }, { status: 500 });
  }
}
