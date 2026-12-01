const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

function isYouTubeId(value: string | null | undefined): value is string {
  return !!value && YOUTUBE_ID.test(value);
}

/**
 * Accepts a bare video id, a watch URL, a youtu.be URL, a shorts URL,
 * a nocookie URL, or an embed URL. Returns null for anything else.
 */
export function parseYouTubeId(input: string | null | undefined): string | null {
  if (!input) return null;
  const value = input.trim();
  if (!value) return null;
  if (isYouTubeId(value)) return value;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, '').replace(/^m\./, '');
  if (host === 'youtu.be') {
    const id = url.pathname.split('/').filter(Boolean)[0];
    return isYouTubeId(id) ? id : null;
  }

  if (host !== 'youtube.com' && host !== 'youtube-nocookie.com') return null;

  if (url.pathname === '/watch') {
    const id = url.searchParams.get('v');
    return isYouTubeId(id) ? id : null;
  }

  const parts = url.pathname.split('/').filter(Boolean);
  if (parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live' || parts[0] === 'v') {
    return isYouTubeId(parts[1]) ? parts[1] : null;
  }

  return null;
}

export function youtubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`;
}

export function youtubeThumbnailSet(videoId: string) {
  return {
    webpSrcset: `https://i.ytimg.com/vi_webp/${videoId}/mqdefault.webp 320w, https://i.ytimg.com/vi_webp/${videoId}/sddefault.webp 640w, https://i.ytimg.com/vi_webp/${videoId}/maxresdefault.webp 1280w`,
    jpgSrcset: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg 320w, https://i.ytimg.com/vi/${videoId}/sddefault.jpg 640w, https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg 1280w`,
    src: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    fallback: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    schema: [
      `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
      `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    ],
  };
}
