import { Accessibility, Gauge, MousePointerClick } from "lucide-react";

import { profile } from "@/lib/portfolio-data";
import { DotCluster } from "./decor";
import { Reveal } from "./reveal";

const principles = [
  { icon: Gauge, label: "Performance-first" },
  { icon: Accessibility, label: "Accessible by default" },
  { icon: MousePointerClick, label: "Pixel-perfect delivery" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-y overflow-x-clip bg-sage px-4 sm:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 sm:gap-14 lg:grid-cols-2 lg:gap-20 xl:gap-24">
        {/* Experience panel, framed like the reference's about photo. */}
        <Reveal direction="left" className="relative">
          <DotCluster className="absolute -left-14 -top-8 hidden xl:block" />
          <div className="relative flex flex-col justify-between gap-8 bg-white p-6 shadow-frame sm:p-10 lg:aspect-square lg:p-12">
            <p className="font-display text-lg font-semibold text-teal">Experience</p>
            <div>
              <p className="font-display text-[clamp(6rem,24vw,10rem)] font-semibold leading-none tracking-tighter text-ink">
                {profile.yearsOfExperience}
              </p>
              <p className="mt-3 text-balance text-lg leading-snug text-ink sm:text-xl">
                Years and 9 months shipping production front-ends
              </p>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6">
              {principles.map(({ icon: Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft">
                  <Icon className="size-4 text-teal" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Bio */}
        <Reveal direction="right">
          <h2
            id="about-title"
            className="type-section font-display font-semibold tracking-tight text-ink"
          >
            Hi, I&apos;m {profile.name}.
          </h2>
          <div className="type-body mt-6 space-y-4 text-ink sm:mt-7 sm:space-y-5 [&_strong]:font-semibold">
            <p>
              I&apos;m {profile.fullName} ({profile.name}), a{" "}
              {profile.role.toLowerCase()} with{" "}
              <strong>{profile.experienceText} of experience</strong> building
              modern web applications, now with AI tooling, design languages, and
              automation baked into the workflow.
            </p>
            <p>
              My sweet spot is where design meets engineering: component architecture
              in <strong>Next.js</strong>, token-driven <strong>design systems</strong>{" "}
              with Tailwind CSS, and motion with <strong>Framer Motion and GSAP</strong>{" "}
              that guides the eye instead of distracting it.
            </p>
            <p>
              I steer <strong>AI coding tools</strong> with design languages and agent
              skills, and use <strong>Playwright</strong> scripts to check my store
              themes for accessibility, layout and broken flows.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
