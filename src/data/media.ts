/**
 * Intro film sequence sources.
 *
 * The four Seedance-generated clips currently stream from the Higgsfield CDN
 * (placeholder hosting). To serve them locally instead, run:
 *
 *   node scripts/download-assets.mjs
 *
 * which saves optimized copies into /public/video — when those files exist
 * they are preferred automatically (see resolveIntroMedia in src/lib/media.ts).
 * You can also drop your own clips into /public/video using the same
 * filenames listed below.
 */

export type IntroSegment = {
  /** Video URL (local /video/... path or remote placeholder URL). */
  src: string;
  /** Segment duration in seconds (used to lay segments on the scrub timeline). */
  duration: number;
  /** Local filename this segment maps to under /public/video. */
  localFile: string;
};

/** Chapter clips of the lens journey, in playback order. */
export const introClips: IntroSegment[] = [
  {
    src: "https://d8j0ntlcm91z4.cloudfront.net/user_3G48L7ssVbLYRKrREqhUVNwqMd4/hf_20260705_030826_0dfe53c4-8f15-4515-94ee-436adffffc78.mp4",
    duration: 8,
    localFile: "intro-1.mp4",
  },
  {
    src: "https://d8j0ntlcm91z4.cloudfront.net/user_3G48L7ssVbLYRKrREqhUVNwqMd4/hf_20260705_032057_52dc83c8-4553-45b5-8b9c-3d2794a5fa5e.mp4",
    duration: 8,
    localFile: "intro-2.mp4",
  },
  {
    src: "https://d8j0ntlcm91z4.cloudfront.net/user_3G48L7ssVbLYRKrREqhUVNwqMd4/hf_20260705_032646_60911f6e-25cd-4ce6-a176-5b683ed25e6d.mp4",
    duration: 8,
    localFile: "intro-3.mp4",
  },
  {
    src: "https://d8j0ntlcm91z4.cloudfront.net/user_3G48L7ssVbLYRKrREqhUVNwqMd4/hf_20260705_034229_f939d1fd-ce64-4b2a-8ffb-19846302167d.mp4",
    duration: 8,
    localFile: "intro-4.mp4",
  },
];

/**
 * Mobile plays a significantly shortened journey: light enters, then the
 * sensor resolves. When /public/video/intro-mobile.mp4 exists it is used
 * as a single compressed segment instead.
 */
export const mobileClipIndexes = [0, 3];

export const mobileLocalFile = "intro-mobile.mp4";

/** Poster shown while the first frames buffer. */
export const introPoster = {
  src: "https://d8j0ntlcm91z4.cloudfront.net/user_3G48L7ssVbLYRKrREqhUVNwqMd4/hf_20260705_030406_20bf3830-ae28-42da-997b-66c499063bcd.png",
  localFile: "intro-poster.jpg",
};
