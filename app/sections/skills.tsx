import { ArrowUpRight } from "lucide-react";

import { skills, toolContributions } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";
import { Stagger, StaggerItem } from "./stagger";

// Bordered, centred cards after the reference's testimonial grid. These are
// third-party tools: the cards say what each one is and link to it, nothing more.
export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section-y px-4 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="skills-title"
          title="Tools I work with"
          description="The AI tooling, design languages, and automation I use day to day. They're built by other teams; each card links to the tool's own site."
        />

        <Stagger
          as="ul"
          staggerDelay={0.08}
          className="mt-10 flex flex-wrap justify-center gap-4 sm:mt-14 sm:gap-5"
        >
          {skills.map((tool) => (
            <StaggerItem
              key={tool.slug}
              as="li"
              className="w-full md:w-[calc((100%-1.25rem)/2)] xl:w-[calc((100%-2.5rem)/3)]"
            >
              <article className="group relative flex h-full flex-col items-center border-2 border-line bg-white px-5 py-8 text-center sm:px-7 sm:py-10 transition-[border-color,box-shadow] duration-300 focus-within:border-sand hover:border-sand hover:shadow-frame">
                <a
                  href={tool.liveUrl ?? tool.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${tool.title}: visit the tool's site (opens in a new tab)`}
                  className="absolute inset-0 z-10 focus-visible:outline-offset-4"
                />
                <p className="font-display text-sm font-semibold text-sand-deep">{tool.category}</p>
                <h3 className="mt-4 inline-flex items-center gap-1.5 font-display text-2xl font-semibold text-ink">
                  {tool.title}
                  <ArrowUpRight
                    className="size-5 text-sand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </h3>
                <p className="mt-2 font-medium text-teal">{tool.summary}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        {toolContributions.length > 0 && (
          <div className="mx-auto mt-12 max-w-2xl text-center sm:mt-16">
            <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              My contributions
            </h3>
            <ul className="mt-4 space-y-2">
              {toolContributions.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 font-medium text-ink hover:underline"
                  >
                    {skills.find((tool) => tool.slug === item.tool)?.title}: {item.title}
                    <ArrowUpRight className="size-4 text-sand" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
