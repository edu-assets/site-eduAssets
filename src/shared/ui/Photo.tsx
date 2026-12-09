import { Window } from "./Window";

interface PhotoProps {
  src: { small: string; large: string };
  width: number;
  height: number;
  alt: string;
  caption?: string;
  address?: string;
  sizes?: string;
  className?: string;
}

// Real photographs only, framed as a window. Width and height are the large file's, so the box is reserved
// before the image loads.
export function Photo({ src, width, height, alt, caption, address, sizes = "(min-width: 900px) 60vw, 100vw", className = "" }: PhotoProps) {
  return (
    <Window caption={caption} address={address} className={className}>
      <img
        src={src.large}
        srcSet={`${src.small} 960w, ${src.large} 1600w`}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full object-cover"
      />
    </Window>
  );
}
