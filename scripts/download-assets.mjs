#!/usr/bin/env node
/**
 * Localizes the cinematic intro clips from their temporary CDN hosting into
 * /public/video, so the site serves them itself (faster, private, permanent).
 *
 * Run on any machine with normal internet access:
 *
 *   node scripts/download-assets.mjs
 *
 * If ffmpeg is installed, each clip is also re-encoded to an all-intra
 * (every-frame-keyframe) file, which makes scroll-scrubbing perfectly smooth,
 * and a shortened compressed mobile cut is produced. Without ffmpeg the raw
 * clips are saved as-is (scrubbing still works, slightly less snappy).
 */
import { execFileSync, execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const videoDir = path.join(root, "public", "video");
const imagesDir = path.join(root, "public", "images");
fs.mkdirSync(videoDir, { recursive: true });

// Parse the clip list straight from the data file so it stays the single
// source of truth.
const mediaTs = fs.readFileSync(path.join(root, "src/data/media.ts"), "utf8");
const clips = [...mediaTs.matchAll(/src:\s*"(https?:[^"]+\.mp4)"[\s\S]*?localFile:\s*"([^"]+)"/g)]
  .map(([, url, file]) => ({ url, file }));
const poster = mediaTs.match(/src:\s*"(https?:[^"]+\.(?:png|jpg|webp))"[\s\S]*?localFile:\s*"([^"]+)"/);

const hasFfmpeg = (() => {
  try {
    execSync("ffmpeg -version", { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
})();

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${path.relative(root, dest)} (${(fs.statSync(dest).size / 1e6).toFixed(1)} MB)`);
}

console.log(`Localizing ${clips.length} intro clip(s)… ffmpeg: ${hasFfmpeg ? "yes" : "no"}`);

const rawFiles = [];
for (const clip of clips) {
  const raw = path.join(videoDir, hasFfmpeg ? `raw-${clip.file}` : clip.file);
  await download(clip.url, raw);
  rawFiles.push({ raw, out: path.join(videoDir, clip.file) });
}

if (poster) {
  await download(poster[1], path.join(imagesDir, poster[2]));
}

if (hasFfmpeg) {
  console.log("Re-encoding for smooth scrubbing (all-intra)…");
  for (const { raw, out } of rawFiles) {
    execFileSync("ffmpeg", [
      "-y", "-hide_banner", "-loglevel", "error",
      "-i", raw,
      "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "23",
      "-x264-params", "keyint=1:scenecut=0",
      "-pix_fmt", "yuv420p", "-movflags", "+faststart",
      out,
    ]);
    fs.rmSync(raw);
    console.log(`✓ ${path.relative(root, out)} (${(fs.statSync(out).size / 1e6).toFixed(1)} MB, all-intra)`);
  }

  // Shortened mobile cut: clips 1 + 4 at 1.6x speed, 720p, tighter CRF.
  const first = path.join(videoDir, clips[0].file);
  const last = path.join(videoDir, clips[clips.length - 1].file);
  const mobile = path.join(videoDir, "intro-mobile.mp4");
  execFileSync("ffmpeg", [
    "-y", "-hide_banner", "-loglevel", "error",
    "-i", first, "-i", last,
    "-filter_complex",
    "[0:v][1:v]concat=n=2:v=1:a=0,setpts=PTS/1.6,scale=1280:720",
    "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "26",
    "-x264-params", "keyint=1:scenecut=0",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart",
    mobile,
  ]);
  console.log(`✓ ${path.relative(root, mobile)} (${(fs.statSync(mobile).size / 1e6).toFixed(1)} MB)`);
}

console.log("\nDone. Local files in /public/video are now preferred automatically.");
