import dark from "~/shared/assets/brand/wordmark-dark.webp";
import light from "~/shared/assets/brand/wordmark-light.webp";

// The eduAssets wordmark ("Assets" with a white outline) is raster art from brand-kit/svg/eduassets-header-*.svg (687×96, shown at up to 4×). Both variants ship; CSS shows the one for the theme
// (or the dark one inside a `.band`), so nothing depends on hydration.
export function Wordmark({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <>
      <img src={light} alt="eduAssets" width={687} height={96} className={`wordmark-light ${className}`} />
      <img src={dark} alt="eduAssets" width={687} height={96} className={`wordmark-dark ${className}`} />
    </>
  );
}
