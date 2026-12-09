import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight, CircleSlash, LayoutDashboard } from "lucide-react";

import type { Project } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  index: number;
  cover: StaticImageData;
  /** Featured cards also show role, stack, challenge and demo/client status. */
  featured?: boolean;
};

const detailRows = [
  { key: "role", label: "My role" },
  { key: "stack", label: "Built with" },
  { key: "challenge", label: "Hardest part" },
  { key: "kind", label: "Demo or client" },
] as const;

export function ProjectCard({ project, index, cover, featured = false }: ProjectCardProps) {
  const unavailable = project.liveStatus?.state === "unavailable";
  const details = featured ? project.details : undefined;

  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      className={cn(
        "group relative flex h-full flex-col bg-white shadow-[0_1px_0_var(--line)]",
        !unavailable &&
          "transition-[transform,box-shadow] duration-500 ease-out focus-within:-translate-y-1 focus-within:shadow-frame hover:-translate-y-1 hover:shadow-frame"
      )}
    >
      {/* Full-card link: a click anywhere opens the live project. Dropped while the demo is down. */}
      {!unavailable && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit the ${project.title} live site (opens in a new tab)`}
          className="absolute inset-0 z-10 focus-visible:outline-offset-4"
        />
      )}

      <div className="relative aspect-5/2 overflow-hidden bg-sage">
        <Image
          src={cover}
          alt={`Banner of the ${project.title} interface`}
          fill
          unoptimized
          sizes="(min-width: 1200px) 40vw, (min-width: 768px) 50vw, 100vw"
          placeholder="blur"
          className={cn(
            "object-cover transition-transform duration-700 ease-out",
            unavailable ? "opacity-80 grayscale-[35%]" : "group-hover:scale-[1.03]"
          )}
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-7 lg:p-9">
        <p className="flex items-center justify-between gap-4 font-display text-sm font-medium text-teal">
          <span>
            {String(index + 1).padStart(2, "0")} · {project.category}
          </span>
          <span className="text-ink-soft">{project.year}</span>
        </p>

        <h3
          id={`${project.slug}-title`}
          className="mt-3 text-balance font-display text-2xl font-semibold leading-tight tracking-tight text-ink sm:mt-4 sm:text-[1.75rem]"
        >
          {project.title}
        </h3>
        <p className="type-body mt-3 text-ink">{project.summary}</p>
        <p className="mt-3 text-[0.9375rem] leading-[1.7] text-ink-soft sm:text-base">{project.description}</p>

        {details && (
          <dl className="@container mt-6 space-y-3.5 border-t border-line pt-5 text-[0.9375rem] leading-[1.65]">
            {/* Label column only when the card itself is wide enough (container query), not the viewport. */}
            {detailRows.map(({ key, label }) => (
              <div key={key} className="@sm:grid @sm:grid-cols-[8.5rem_1fr] @sm:gap-x-5">
                <dt className="font-display text-sm font-semibold text-sand-deep @sm:pt-0.5">{label}</dt>
                <dd className="mt-0.5 text-ink @sm:mt-0">{details[key]}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2 sm:mt-6">
          {project.tags.map((tag) => (
            <li key={tag} className="bg-sage px-3 py-1.5 text-sm text-ink">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 sm:pt-8">
          {unavailable ? (
            <p className="text-ink-soft">
              <span className="inline-flex items-center gap-1.5 font-display font-medium">
                <CircleSlash className="size-4 shrink-0" aria-hidden="true" />
                Live demo unavailable
              </span>
              <span className="mt-1 block text-sm">
                The demo store was offline when last checked ({project.liveStatus?.checked}).
              </span>
            </p>
          ) : (
            <p aria-hidden="true" className="inline-flex items-center gap-1.5 font-display font-medium text-ink">
              <span className="underline-sand">Visit live site</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </p>
          )}
          {project.dashboardUrl && (
            // Sits above the full-card link so it opens the dashboard instead of the storefront.
            <a
              href={project.dashboardUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open the ${project.title} merchant dashboard, demo data (opens in a new tab)`}
              className="relative z-20 inline-flex min-h-11 items-center gap-1.5 bg-sage px-3 py-1.5 font-display text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline-offset-4"
            >
              <LayoutDashboard className="size-4" aria-hidden="true" />
              Merchant dashboard · demo data
            </a>
          )}
        </div>
        {project.dataNote && (
          <p className="mt-3 text-sm leading-normal text-ink-soft">{project.dataNote}</p>
        )}
      </div>
    </article>
  );
}
