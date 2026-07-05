import fs from "node:fs";
import path from "node:path";
import {
  introClips,
  introPoster,
  mobileClipIndexes,
  mobileLocalFile,
  type IntroSegment,
} from "@/data/media";

export type ResolvedIntroMedia = {
  /** Desktop scrub timeline segments, in order. */
  segments: { src: string; duration: number }[];
  /** Shortened mobile timeline segments. */
  mobileSegments: { src: string; duration: number }[];
  poster: string | null;
};

const publicDir = () => path.join(process.cwd(), "public");

function localVideo(file: string): string | null {
  return fs.existsSync(path.join(publicDir(), "video", file))
    ? `/video/${file}`
    : null;
}

function resolveSegment(seg: IntroSegment): { src: string; duration: number } | null {
  const local = localVideo(seg.localFile);
  if (local) return { src: local, duration: seg.duration };
  if (seg.src.startsWith("http")) return { src: seg.src, duration: seg.duration };
  return null; // placeholder entry with no usable source yet
}

/**
 * Local files in /public/video win; otherwise fall back to the remote
 * placeholder URLs. Runs on the server only.
 */
export function resolveIntroMedia(): ResolvedIntroMedia {
  const segments = introClips
    .map(resolveSegment)
    .filter((s): s is { src: string; duration: number } => s !== null);

  const mobileLocal = localVideo(mobileLocalFile);
  const mobileSegments = mobileLocal
    ? [{ src: mobileLocal, duration: 10.1 }]
    : mobileClipIndexes
        .map((i) => introClips[i])
        .filter(Boolean)
        .map(resolveSegment)
        .filter((s): s is { src: string; duration: number } => s !== null);

  const posterLocal = fs.existsSync(
    path.join(publicDir(), "images", introPoster.localFile),
  )
    ? `/images/${introPoster.localFile}`
    : null;

  return {
    segments,
    mobileSegments,
    poster: posterLocal ?? (introPoster.src.startsWith("http") ? introPoster.src : null),
  };
}
