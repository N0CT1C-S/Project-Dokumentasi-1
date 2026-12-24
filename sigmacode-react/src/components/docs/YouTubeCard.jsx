import { ExternalLink, Play } from "lucide-react";

export function YouTubeCard({ video }) {
  if (!video || !video.id) return null;

  const watchUrl = video.url || `https://www.youtube.com/watch?v=${video.id}`;
  const thumbUrl = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;

  return (
    <a
      href={watchUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="yt-card"
      aria-label={`Tonton ${video.title} oleh ${video.channel} di YouTube`}
    >
      <div className="yt-thumb-wrap">
        <img
          src={thumbUrl}
          alt={`Thumbnail tutorial ${video.title}`}
          className="yt-thumb"
          loading="lazy"
        />
        <span className="yt-play-overlay" aria-hidden="true">
          <span className="yt-play-badge">
            <Play size={18} strokeWidth={1.75} fill="currentColor" />
          </span>
        </span>
        {video.duration && <span className="yt-duration">{video.duration}</span>}
      </div>

      <div className="yt-body">
        <span className="yt-kicker">
          <span>Video Tutorial</span>
          <span className="yt-lang-badge">{video.language || "English"}</span>
        </span>
        <h3 className="yt-title">{video.title}</h3>
        <div className="yt-meta">
          <span>{video.channel}</span>
          <span className="yt-cta">
            <span>Buka di YouTube</span>
            <ExternalLink size={12} strokeWidth={1.75} />
          </span>
        </div>
      </div>
    </a>
  );
}
