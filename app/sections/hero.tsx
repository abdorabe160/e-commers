import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";

import { profile } from "@/lib/portfolio-data";
import portrait from "@/public/profile.png";
import { FoldedTriangles } from "./decor";

// Rendered without reveal animations: the heading and portrait are the first paint.
export function HeroSection() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative">
      <div className="relative overflow-x-clip bg-cream">
        {/* Top-right until the page has a gutter wide enough to hold it beside the copy. */}
        <FoldedTriangles className="absolute right-4 top-5 size-11 sm:right-8 sm:top-8 sm:size-14 min-[1400px]:left-8 min-[1400px]:right-auto min-[1400px]:top-16 min-[1400px]:size-20" />

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 pt-16 sm:px-8 sm:pt-20 md:grid-cols-[1.15fr_0.85fr] md:gap-8 lg:gap-12 lg:pt-20 xl:px-0">
          {/* Copy */}
          <div className="md:self-center md:pb-16 lg:pb-24">
            <h1 id="hero-title">
              <span className="block font-display text-base font-medium text-sand-deep sm:text-lg">
                {profile.name} · {profile.role} in {profile.location}
              </span>
              <span className="mt-4 block text-balance font-display text-[clamp(2.25rem,10vw,3rem)] font-semibold leading-[1.14] tracking-tight text-ink sm:mt-5 md:text-[clamp(2.5rem,5.2vw,3.45rem)]">
                I turn ambitious designs into{" "}
                <span className="underline-sand">fast, living interfaces.</span>
              </span>
            </h1>

            <p className="type-body mt-6 max-w-xl text-pretty text-ink sm:mt-7">
              {profile.experienceText} building modern web applications,
              e-commerce storefronts and store themes, now with AI tooling, design
              languages, and automation baked into the workflow.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
              <a
                href="#projects"
                className="group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap bg-ink px-5 font-display font-medium text-white transition-colors hover:bg-[#1f2235] max-sm:flex-1 sm:px-6"
              >
                See my work
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center whitespace-nowrap border border-ink/25 px-5 font-display font-medium text-ink transition-colors hover:border-ink hover:bg-white/60 max-sm:flex-1 sm:px-6"
              >
                Let&apos;s talk
              </a>
              <a
                href="/Abdelrahman-Mohamed-Rabie-CV.pdf"
                download
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap border border-ink/25 px-5 font-display font-medium text-ink transition-colors hover:border-ink hover:bg-white/60 max-sm:w-full sm:px-6"
              >
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </a>
            </div>

            <p className="mt-6 inline-flex items-center gap-2.5 text-sm font-medium text-ink-soft">
              <span aria-hidden="true" className="size-2 rounded-full bg-teal" />
              {profile.availability}
            </p>
          </div>

          {/* Portrait over the sand arc; it hangs past the band's lower edge. */}
          <div className="relative mx-auto w-full max-w-[17rem] self-end sm:max-w-[20rem] md:max-w-none lg:max-w-[27rem]">
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-1/2 aspect-5/2 w-[168%] -translate-x-1/2 lg:w-[150%] overflow-hidden"
            >
              <div className="aspect-square w-full rounded-full bg-sand" />
            </div>
            <Image
              src={portrait}
              alt={`Portrait of ${profile.fullName}`}
              sizes="(min-width: 3200px) 810px, (min-width: 2300px) 594px, (min-width: 1800px) 486px, (min-width: 1024px) 432px, (min-width: 768px) 38vw, 320px"
              fetchPriority="high"
              placeholder="blur"
              className="relative -mb-14 aspect-4/5 w-full object-cover shadow-frame"
            />
          </div>
        </div>
      </div>
      {/* Room for the overhanging portrait. */}
      <div aria-hidden="true" className="h-14" />
    </section>
  );
}
