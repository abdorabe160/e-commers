import { cn } from "@/lib/utils";

// Small line-drawn marks borrowed from the reference's visual language.

// Wavy sand rule set under centred section titles.
export function WaveRule({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 148 14"
      fill="none"
      aria-hidden="true"
      className={cn("h-3.5 w-36 text-sand", className)}
    >
      <path
        d="M1 7c6.1 0 6.1-5.5 12.2-5.5S19.3 12.5 25.4 12.5 31.5 1.5 37.6 1.5s6.1 11 12.2 11 6.1-11 12.2-11 6.1 11 12.2 11 6.1-11 12.2-11 6.1 11 12.2 11 6.1-11 12.2-11 6.1 11 12.2 11 6.1-11 12.2-11S147 7 147 7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Two folded paper triangles, top-left of the hero.
export function FoldedTriangles({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={cn("size-20 text-sand", className)}
    >
      <path d="M2 26h52v52L2 26Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M26 2h52v52L26 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

// Loose dot grid with one open ring, beside the about photo frame.
export function DotCluster({ className }: { className?: string }) {
  const dots = [
    [84, 4], [124, 4], [84, 44], [44, 84], [84, 84], [4, 124], [44, 124], [84, 124],
  ];
  return (
    <svg
      viewBox="0 0 130 130"
      fill="none"
      aria-hidden="true"
      className={cn("size-32 text-sage-deep", className)}
    >
      <circle cx="44" cy="44" r="13" stroke="currentColor" strokeWidth="2" />
      {dots.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="currentColor" />
      ))}
    </svg>
  );
}
