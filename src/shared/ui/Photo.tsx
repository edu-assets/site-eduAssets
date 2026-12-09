interface PhotoProps {
  src: { small: string; large: string };
  width: number;
  height: number;
  alt: string;
  caption?: string;
  sizes?: string;
  className?: string;
  captionClassName?: string;
}

// Real photographs only. Width and height are the large file's, so the box is reserved before the image loads.
export function Photo({ src, width, height, alt, caption, sizes = "(min-width: 900px) 60vw, 100vw", className = "", captionClassName = "text-muted" }: PhotoProps) {
  return (
    <figure className={className}>
      <img
        src={src.large}
        srcSet={`${src.small} 960w, ${src.large} 1600w`}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-lg object-cover"
      />
      {caption && <figcaption className={`mt-3 text-xs ${captionClassName}`}>{caption}</figcaption>}
    </figure>
  );
}
