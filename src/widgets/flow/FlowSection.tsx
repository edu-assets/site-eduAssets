import { useContent } from "~/shared/content";
import type { LandingContent } from "~/shared/content";
import { Icon } from "~/shared/ui/Icon";
import { Section } from "~/shared/ui/Section";

type Tone = LandingContent["features"]["effects"]["items"][number]["tone"];

// Status dots on the band: each one is the stock state an action leads to.
const DOT: Record<Tone, string> = {
  neutral: "bg-band-accent",
  success: "bg-band-ok",
  warning: "bg-band-warn",
  error: "bg-band-bad",
};

// The loan cycle (steps) and what each action does to the stock, together on the ink-blue band.
export function FlowSection() {
  const { flow, features } = useContent();
  const { effects } = features;
  return (
    <Section id="flow" title={flow.title} lead={flow.lead} band>
      <ol data-stagger className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {flow.steps.map((step, index) => (
          <li key={step.title} className="relative border-t border-band-line pt-6">
            <span aria-hidden="true" className="absolute -top-px left-0 h-0.5 w-10 bg-band-accent" />
            <span className="font-mono text-sm font-medium text-band-accent tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-md font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm text-band-muted">{step.text}</p>
          </li>
        ))}
      </ol>

      <div data-reveal className="mt-16 grid gap-8 rounded-xl border border-band-line bg-band-raised p-6 md:mt-20 md:grid-cols-12 md:p-10">
        <div className="md:col-span-4">
          <h3 className="text-lg font-semibold">{effects.title}</h3>
          <p className="mt-2 text-sm text-band-muted">{effects.lead}</p>
        </div>
        <ul data-stagger className="divide-y divide-band-line md:col-span-8">
          {effects.items.map((item) => {
            const [from, to] = item.effect.split(" → ");
            return (
              <li key={item.action} className="grid gap-2 py-3.5 sm:grid-cols-12 sm:items-center sm:gap-4">
                <span className="font-semibold sm:col-span-4">{item.action}</span>
                <span className="flex flex-wrap items-center gap-2.5 font-mono text-xs sm:col-span-8">
                  <span className="text-band-muted">{from}</span>
                  <Icon name="arrowRight" className="size-3.5 text-band-muted" />
                  <span className="inline-flex items-center gap-2 rounded-sm border border-band-line px-2 py-1 text-band-text">
                    <span aria-hidden="true" className={`size-1.5 rounded-full ${DOT[item.tone]}`} />
                    {to}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
