import { stack } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";
import { Stagger, StaggerItem } from "./stagger";

// The tools behind the work, set like the reference's row of client wordmarks.
export function StackStrip() {
  return (
    <section aria-labelledby="stack-title" className="section-y px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="stack-title" title="The stack behind my work" />
        <Stagger
          as="ul"
          staggerDelay={0.05}
          className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-5 sm:mt-12 sm:gap-x-14 sm:gap-y-8"
        >
          {stack.map((tech) => (
            <StaggerItem
              key={tech}
              as="li"
              className="whitespace-nowrap font-display text-lg font-semibold tracking-tight text-ink/70 transition-colors duration-300 hover:text-ink sm:text-2xl"
            >
              {tech}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
