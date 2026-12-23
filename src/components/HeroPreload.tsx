/** Lets the browser fetch a CSS hero background right away, not after layout finds it. */
export function HeroPreload({ src }: { src: string }) {
  return <link rel="preload" as="image" type="image/webp" href={src} fetchPriority="high" />;
}
