import { prisma } from "@/lib/prisma";

// The media table is created on first use so the feature can ship without a
// migration step. `prisma db push` picks the model up for any fresh database.
let ready = false;

export async function ensureMediaTable() {
  if (ready) return;
  await prisma.$executeRawUnsafe(
    `CREATE TABLE IF NOT EXISTS "media_videos" (
      "id" TEXT PRIMARY KEY,
      "title" TEXT NOT NULL DEFAULT '',
      "url" TEXT NOT NULL,
      "active" BOOLEAN NOT NULL DEFAULT TRUE,
      "sortOrder" INTEGER NOT NULL DEFAULT 0,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`
  );
  await prisma.$executeRawUnsafe(
    `CREATE INDEX IF NOT EXISTS "media_videos_active_idx" ON "media_videos" ("active")`
  );
  ready = true;
}

export function youtubeId(url: string): string | null {
  const s = String(url || "").trim();
  const patterns = [
    /(?:youtube\.com\/watch\?[^#]*\bv=)([A-Za-z0-9_-]{11})/,
    /youtu\.be\/([A-Za-z0-9_-]{11})/,
    /youtube\.com\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const m = s.match(re);
    if (m) return m[1];
  }
  return null;
}

export function isYouTubeUrl(url: string): boolean {
  return /(?:youtube\.com|youtu\.be)/i.test(String(url || ""));
}
