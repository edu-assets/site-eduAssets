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

export function PanelQuestions({ title, questions, className = "" }: { title: string; questions: string[]; className?: string }) {
  return (
    <div className={`rounded-lg border border-soft-line bg-soft p-5 md:p-6 ${className}`}>
      <p className="font-semibold">{title}</p>
      <ul data-stagger className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {questions.map((question, index) => {
          const mark = MARKS[index] ?? MARKS[0]!;
          return (
            <li key={question} className="flex items-center gap-3 rounded-md border border-line bg-surface px-4 py-3">
              <Icon name={mark.icon} className={`size-5 shrink-0 ${mark.tone}`} />
              <span className="text-sm font-medium">{question}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
