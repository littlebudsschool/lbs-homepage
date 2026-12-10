/** Extract the video id from any common YouTube URL form. */
export function youtubeId(url: string): string | undefined {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\.|^m\./, '');
    if (host === 'youtu.be') return u.pathname.split('/')[1] || undefined;
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const v = u.searchParams.get('v');
      if (v) return v;
      const [, kind, id] = u.pathname.split('/');
      if (kind && ['embed', 'shorts', 'live', 'v'].includes(kind)) return id || undefined;
    }
  } catch {
    // fall through
  }
  return undefined;
}
