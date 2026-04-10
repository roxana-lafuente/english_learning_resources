/**
 * Lightweight stubs for Next.js modules that don't work in a jsdom environment.
 * Referenced from vitest.config.ts via the `alias` option.
 */

export function MockImage({
  src,
  alt,
  ...props
}: {
  src: string;
  alt: string;
  [key: string]: unknown;
}) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={typeof src === "string" ? src : ""} alt={alt} {...props} />;
}

export function MockLink({
  href,
  children,
  ...props
}: {
  href: string;
  children: React.ReactNode;
  [key: string]: unknown;
}) {
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
