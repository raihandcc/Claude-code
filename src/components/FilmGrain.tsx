/**
 * Fixed full-viewport film grain generated from an inline SVG turbulence
 * noise tile — no image asset, ~1KB, GPU-composited.
 */
const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function FilmGrain() {
  return (
    <div
      aria-hidden="true"
      className="film-grain"
      style={{ backgroundImage: noise, backgroundSize: "240px 240px" }}
    />
  );
}
