import { Icon, type IconName } from "~/shared/ui/Icon";

// The five questions match, in order, the summary cards of the app's Dashboard (total, on loan, maintenance,
// broken, history); color only where it is a stock state.
const MARKS: { icon: IconName; tone: string }[] = [
  { icon: "box", tone: "text-brand-ink" },
  { icon: "swap", tone: "text-brand-ink" },
  { icon: "wrench", tone: "text-warn" },
  { icon: "alert", tone: "text-bad" },
  { icon: "history", tone: "text-muted" },
];

export function PanelQuestions({ title, questions }: { title: string; questions: string[] }) {
  return (
    <div className="mt-12 rounded-xl border border-soft-line bg-soft p-5 md:p-8">
      <p className="font-semibold">{title}</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {questions.map((question, index) => {
          const mark = MARKS[index] ?? MARKS[0]!;
          return (
            <li key={question} className="flex gap-3 rounded-lg border border-line bg-surface p-4 lg:flex-col">
              <Icon name={mark.icon} className={`size-5 shrink-0 ${mark.tone}`} />
              <span className="text-sm font-medium">{question}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
