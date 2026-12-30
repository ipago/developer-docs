import wordmark from "@/assets/ipago-wordmark.svg";

/**
 * The iPago wordmark, for light surfaces: the docs have no dark theme.
 *
 * The file is a copy of the marketing site's, drawn by its
 * scripts/brand/generate.mjs. It is an <img>, not inline SVG, because the
 * sidebar and the mobile bar each hold a logo and inline copies would share a
 * mask id.
 */
export default function Logo({
  className = "",
  height = 28,
}: {
  className?: string;
  /** Height in px, from the dot of the i to the tail of the g. */
  height?: number;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a static SVG; next/image adds nothing here
    <img
      src={wordmark.src}
      alt="iPago"
      width={Math.round((height * 296) / 120)}
      height={height}
      className={`shrink-0 ${className}`}
    />
  );
}
