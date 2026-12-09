import dark from "~/shared/assets/brand/logo-dark.svg";
import light from "~/shared/assets/brand/logo-light.svg";

// The logo set inside the hero title, sized in `em` so it scales with the heading. Same vector artwork as the header
// wordmark (brand-kit, 1806×256); the hero adds a brand glow behind it and one light sweep across the letters after
// load (skipped with reduced motion). Styles and the sweep's mask live in app.css.
export function HeroLogo() {
  return (
    <span className="hero-logo">
      <img src={light} alt="eduAssets" width={1806} height={256} className="hero-logo-light" />
      <img src={dark} alt="eduAssets" width={1806} height={256} className="hero-logo-dark" />
    </span>
  );
}
