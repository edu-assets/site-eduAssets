import dark from "~/shared/assets/brand/hero-logo-dark.webp";
import light from "~/shared/assets/brand/hero-logo-light.webp";

// The logo set inside the hero title, sized in `em` so it scales with the heading. It differs from the header
// wordmark on purpose: the outline-free gradient artwork from brand-kit/svg/eduassets-horizontal-gradient*.svg (894×120, sharp at 2×), a brand glow behind it and one light
// sweep across the letters after load (skipped with reduced motion). Styles and the sweep's mask live in app.css.
export function HeroLogo() {
  return (
    <span className="hero-logo">
      <img src={light} alt="eduAssets" width={894} height={120} className="hero-logo-light" />
      <img src={dark} alt="eduAssets" width={894} height={120} className="hero-logo-dark" />
    </span>
  );
}
