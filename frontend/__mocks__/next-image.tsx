import React from "react";

type ImageProps = {
  src: string | { src: string };
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
};

export default function Image({ src, alt, ...props }: ImageProps) {
  const resolvedSrc = typeof src === "object" ? src.src : src;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={resolvedSrc} alt={alt} {...props} />;
}
