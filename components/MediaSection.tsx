"use client";

// Home page "Ayaan Media" strip. Links are posted in Admin → Media; until the
// first real link is posted, placeholder YouTube cards are shown.
import { useEffect, useState } from "react";

type MediaVideo = { id: string; title: string; url: string };

const PLACEHOLDER_VIDEOS: MediaVideo[] = [
  { id: "placeholder-1", title: "Ayaan campus tour — classrooms, grounds and hostels", url: "https://www.youtube.com/watch?v=AYAAN_VIDEO_1" },
  { id: "placeholder-2", title: "Topper interviews — how SI and Constable selections happened", url: "https://www.youtube.com/watch?v=AYAAN_VIDEO_2" },
  { id: "placeholder-3", title: "Morning physical training with Dr. Md. Anwar", url: "https://www.youtube.com/watch?v=AYAAN_VIDEO_3" },
];

function youtubeId(url: string): string | null {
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

export default function MediaSection() {
  const [videos, setVideos] = useState<MediaVideo[]>(PLACEHOLDER_VIDEOS);

  useEffect(() => {
    fetch("/api/media", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d) && d.length > 0) setVideos(d);
      })
      .catch(() => {});
  }, []);

  return (
    <section className="container-soft mt-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="text-xs font-bold tracking-widest text-rose-600">AYAAN MEDIA</div>
          <h2 className="mt-2 font-display font-bold text-2xl text-navy-900">Watch Ayaan in action</h2>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            Campus tours, topper interviews and training clips — posted by the Ayaan team.
          </p>
        </div>
        <a
          href="https://www.youtube.com/results?search_query=Ayaan+Police+Academy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-navy-800 hover:underline"
        >
          More on YouTube →
        </a>
      </div>

      <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {videos.map((v) => {
          const id = youtubeId(v.url);
          return (
            <a
              key={v.id}
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card overflow-hidden interactive-card group flex flex-col focus-ring"
              data-no-reveal
            >
              <div className="relative aspect-video bg-gradient-to-br from-navy-900 to-slate-700 grid place-items-center overflow-hidden">
                {id && (
                  <img
                    src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
                    alt={v.title || "Ayaan video"}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition"
                  />
                )}
                <span className="relative z-10 w-12 h-12 rounded-full bg-white/95 text-[#3e2723] grid place-items-center text-lg shadow-lg group-hover:scale-105 transition">
                  ▶
                </span>
              </div>
              <div className="p-4">
                <div className="font-semibold text-navy-900 leading-snug group-hover:text-navy-800">
                  {v.title || "Ayaan video"}
                </div>
                <div className="mt-1 text-xs text-slate-500">Watch on YouTube →</div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
