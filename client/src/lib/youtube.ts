/** A YouTube video ID from a shorts, watch, youtu.be or embed URL, or a bare ID. */
export function youtubeId(input: string) {
  const s = input.trim();
  const m =
    s.match(/(?:v=|\/shorts\/|\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{6,})/) || s.match(/^([A-Za-z0-9_-]{6,})$/);
  return m ? m[1] : s;
}

/** Privacy-friendly embed URL that starts playing (with sound: it follows a click). */
export function youtubeEmbed(id: string) {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${id}`;
}
