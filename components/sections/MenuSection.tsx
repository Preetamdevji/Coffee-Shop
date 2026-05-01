import { FadeIn } from "@/components/ui/FadeIn";
import type { MenuCategory } from "@/content/site-content";

interface MenuSectionProps {
  categories: MenuCategory[];
  headline?: string;
  subheadline?: string;
}

export function MenuSection({ categories, headline, subheadline }: MenuSectionProps) {
  return (
    <section className="py-20 lg:py-28" aria-labelledby={headline ? "menu-heading" : undefined}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {(headline || subheadline) && (
          <FadeIn className="text-center mb-16">
            {headline && (
              <h2
                id="menu-heading"
                className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-4"
              >
                {headline}
              </h2>
            )}
            {subheadline && (
              <p className="text-[var(--color-text-muted)] text-lg max-w-[540px] mx-auto">
                {subheadline}
              </p>
            )}
          </FadeIn>
        )}

        <div className="space-y-14">
          {categories.map((category, catIdx) => (
            <div key={category.id} id={category.id}>
              <FadeIn delay={catIdx * 0.05}>
                <div>
                  <div className="mb-5">
                    <h3 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)]">
                      {category.title}
                    </h3>
                    {category.description && (
                      <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                        {category.description}
                      </p>
                    )}
                  </div>

                  <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] overflow-hidden">
                    {category.items.map((item, itemIdx) => (
                      <div
                        key={item.name}
                        className={`flex items-start justify-between gap-6 px-5 py-4 ${
                          itemIdx < category.items.length - 1
                            ? "border-b border-[var(--color-border)]"
                            : ""
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-[var(--color-text-heading)] [font-family:var(--font-heading)]">
                            {item.name}
                          </p>
                          {item.description && (
                            <p className="mt-0.5 text-sm text-[var(--color-text-muted)] leading-relaxed">
                              {item.description}
                            </p>
                          )}
                        </div>
                        <span className="shrink-0 font-semibold text-[var(--color-brand-primary)] [font-family:var(--font-heading)] tabular-nums">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
