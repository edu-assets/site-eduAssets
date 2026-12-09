import dark from "~/shared/assets/brand/wordmark-dark.webp";
import light from "~/shared/assets/brand/wordmark-light.webp";

// The eduAssets wordmark is raster art (440×62, shown at 2×). Both variants ship; CSS shows the one for the theme
// (or the dark one inside a `.band`), so nothing depends on hydration.
export function Wordmark({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <>
      <img src={light} alt="eduAssets" width={440} height={62} className={`wordmark-light ${className}`} />
      <img src={dark} alt="eduAssets" width={440} height={62} className={`wordmark-dark ${className}`} />
    </>
  );
}
