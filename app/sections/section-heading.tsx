import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { WaveRule } from "./decor";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: string;
  align?: "center" | "start";
  className?: string;
};

// Section title in the reference style: a calm display heading, a wavy sand
// rule, and one line of supporting copy.
export function SectionHeading({
  id,
  title,
  description,
  eyebrow,
  align = "center",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal className={cn(centered && "text-center", className)}>
      {eyebrow && (
        <p className="mb-3 font-display text-lg font-semibold text-teal">{eyebrow}</p>
      )}
      <h2
        id={id}
        className={cn(
          "type-section text-balance font-display font-semibold leading-[1.1] tracking-tight text-ink",
          centered && "mx-auto max-w-3xl"
        )}
      >
        {title}
      </h2>
      <WaveRule className={cn("mt-5", centered && "mx-auto")} />
      {description && (
        <p
          className={cn(
            "type-body mt-4 max-w-2xl text-pretty text-ink-soft",
            centered && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
