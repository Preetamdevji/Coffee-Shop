import { FadeIn } from "@/components/ui/FadeIn";

const EVENTS = [
  {
    id: "open-mic",
    dateLabel: "Every Thursday",
    title: "Weekly Open Mic",
    description: "Local musicians, poets, and storytellers take the stage. Free entry, just show up.",
    time: "7:00 PM",
  },
  {
    id: "latte-art",
    dateLabel: "Last Saturday",
    title: "Latte Art Workshop",
    description: "Learn to pour rosettes and tulips with one of our head baristas. Hands-on, no experience needed.",
    time: "2:00 PM · Monthly",
  },
  {
    id: "roasting-101",
    dateLabel: "2nd Sunday",
    title: "Roasting 101",
    description: "Watch a live roasting demo, taste through the stages, and take home a bag of what we make.",
    time: "11:00 AM · Monthly",
  },
];

export function EventsSection() {
  return (
    <section
      id="events"
      className="py-20 lg:py-28 bg-[var(--color-bg-secondary)]"
      aria-labelledby="events-heading"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-14">
          <h2
            id="events-heading"
            className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-4"
          >
            What&apos;s Happening
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg max-w-[480px] mx-auto">
            Community events, workshops, and pop-ups — always free or low cost.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {EVENTS.map((event, i) => (
            <FadeIn key={event.id} delay={i * 0.08} direction="up">
              <div className="group flex flex-col h-full rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] p-6 transition-shadow duration-200 hover:[box-shadow:var(--shadow-md)]">
                <span className="inline-block self-start mb-4 px-3 py-1 rounded-full text-xs font-semibold bg-[var(--color-brand-secondary)]/10 text-[var(--color-brand-secondary)] border border-[var(--color-brand-secondary)]/20">
                  {event.dateLabel}
                </span>
                <h3 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-2">
                  {event.title}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed flex-1">
                  {event.description}
                </p>
                <p className="mt-4 text-xs font-semibold text-[var(--color-text-subtle)] uppercase tracking-widest">
                  {event.time}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
