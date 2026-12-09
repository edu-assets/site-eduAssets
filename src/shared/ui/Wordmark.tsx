import dark from "~/shared/assets/brand/logo-dark.svg";
import light from "~/shared/assets/brand/logo-light.svg";

// The eduAssets wordmark, pure vector from brand-kit (Fluxo): "edu" navy + "Assets" #2563EB on light, "edu" white +
// "Assets" #5C8AF4 on dark (1806×256). Both variants ship; CSS shows the one for the theme (or the dark one inside a
// `.band`), so nothing depends on hydration.
export function Wordmark({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <>
      <img src={light} alt="eduAssets" width={1806} height={256} className={`wordmark-light ${className}`} />
      <img src={dark} alt="eduAssets" width={1806} height={256} className={`wordmark-dark ${className}`} />
    </>
  );
}
