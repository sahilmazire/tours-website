import manifest from "./media.json";

export type ImageKey = (typeof manifest.images)[number]["key"];
export type VideoKey = (typeof manifest.videos)[number]["key"];

export interface MediaImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface MediaVideo {
  src: string;
  poster: MediaImage;
}

const IMAGE_DIR = "/media/images/";
const VIDEO_DIR = "/media/video/";

/** Every image on the site comes from here. To swap in real photos, drop the
 *  file into public/media/images and update "file" in media.json. */
export function image(key: ImageKey): MediaImage {
  const entry = manifest.images.find((i) => i.key === key);
  if (!entry) throw new Error(`Unknown image key: ${key}`);
  return { src: IMAGE_DIR + entry.file, alt: entry.alt, width: 1600, height: 1000 };
}

export function video(key: VideoKey): MediaVideo {
  const entry = manifest.videos.find((v) => v.key === key);
  if (!entry) throw new Error(`Unknown video key: ${key}`);
  return { src: VIDEO_DIR + entry.file, poster: image(entry.poster as ImageKey) };
}
