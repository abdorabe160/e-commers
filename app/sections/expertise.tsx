import { Layers, Sparkles, Wind, type LucideIcon } from "lucide-react";

import { expertise } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";
import { Stagger, StaggerItem } from "./stagger";

const cards: Record<
  (typeof expertise)[number]["name"],
  { icon: LucideIcon; tone: string; iconTone: string }
> = {
  "AI-Assisted Front-End": { icon: Sparkles, tone: "bg-cream", iconTone: "text-sand" },
  "Design Systems": { icon: Layers, tone: "bg-sage", iconTone: "text-sage-deep" },
  "Testing & Automation": { icon: Wind, tone: "bg-mist", iconTone: "text-mist-deep" },
};

// Three pastel cards, after the reference's services row.
export function ExpertiseSection() {
  return (
    <section aria-labelledby="expertise-title" className="section-y px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="expertise-title" title="What I bring" />
        <Stagger staggerDelay={0.1} className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3">
          {expertise.map((item) => {
            const { icon: Icon, tone, iconTone } = cards[item.name];
            return (
              <StaggerItem key={item.name} className="h-full">
                <article
                  className={cn(
                    "flex h-full flex-col items-center px-6 py-9 text-center transition-transform duration-300 hover:-translate-y-1 sm:px-8 sm:py-12 md:px-5 lg:px-8",
                    tone
                  )}
                >
                  <Icon className={cn("size-12 sm:size-16", iconTone)} strokeWidth={1.1} aria-hidden="true" />
                  <h3 className="mt-5 text-balance font-display text-xl font-semibold text-ink sm:mt-7 sm:text-2xl">
                    {item.name}
                  </h3>
                  <p className="type-body mt-3 max-w-md text-ink sm:mt-4">
                    {item.description}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
