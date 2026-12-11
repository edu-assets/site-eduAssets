import logo from "~/shared/assets/brand/logo-dark.svg";

// The ink band used by the "curtain" motion (sectionNav.ts fills the step and the name and drives data-state).
// Decorative: the heading of the section takes focus when the band lifts.
export function NavCurtain() {
  return (
    <div id="nav-curtain" aria-hidden="true" className="nav-curtain band bg-band text-band-text">
      <div className="nav-curtain-inner mx-auto w-full max-w-wide px-5 md:px-8">
        <img src={logo} alt="" width={160} height={40} className="nav-curtain-logo h-7 w-auto" />
        <p className="mt-10 font-mono text-sm text-band-accent" data-curtain-step />
        <p className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl" data-curtain-title />
      </div>
    </div>
  );
}
