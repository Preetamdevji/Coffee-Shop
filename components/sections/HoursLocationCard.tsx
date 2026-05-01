import { Clock, MapPin } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

const HOURS = [
  { days: "Mon – Fri", time: "6:00 AM – 8:00 PM" },
  { days: "Sat – Sun", time: "7:00 AM – 9:00 PM" },
];

const ADDRESS = "123 Brewery Lane, [City], TX 75001";

export function HoursLocationCard() {
  return (
    <section className="py-16 bg-[var(--color-bg-secondary)]" aria-label="Hours and location">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Hours */}
            <div className="flex gap-4 p-6 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
              <span
                className="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20 text-[var(--color-brand-primary)]"
                aria-hidden="true"
              >
                <Clock size={20} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
                  Hours
                </p>
                <table className="text-sm w-full">
                  <tbody>
                    {HOURS.map(({ days, time }) => (
                      <tr key={days}>
                        <td className="pr-6 py-0.5 text-[var(--color-text-muted)]">{days}</td>
                        <td className="py-0.5 font-medium text-[var(--color-text-heading)]">{time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Location */}
            <div className="flex gap-4 p-6 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
              <span
                className="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20 text-[var(--color-brand-primary)]"
                aria-hidden="true"
              >
                <MapPin size={20} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
                  Location
                </p>
                <p className="text-sm font-medium text-[var(--color-text-heading)] mb-3">
                  {ADDRESS}
                </p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-brand-primary)] hover:text-[var(--color-brand-primary-hover)] transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
