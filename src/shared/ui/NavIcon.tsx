import dark from "~/shared/assets/brand/nav-icon-dark.svg";
import light from "~/shared/assets/brand/nav-icon-light.svg";

// The product icon in the header: the notebook with the Fluxo A reversed out of the screen (brand-kit
// eduassets-notebook-nav-*.svg, small cut so the A reads at ~40 px). Gradient and a faint screen sheen live in the
// SVG; the brand glow and the hover lift live in app.css. Both variants ship and CSS shows the one for the theme.
export function NavIcon({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <span className="nav-icon">
      <img src={light} alt="eduAssets" width={256} height={256} className={`nav-icon-light ${className}`} />
      <img src={dark} alt="eduAssets" width={256} height={256} className={`nav-icon-dark ${className}`} />
    </span>
  );
}
