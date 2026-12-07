"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ReleaseFeature {
  label: string;
  detail: string;
}

export interface Release {
  name: string;
  month: string;
  href: string;
  features: ReleaseFeature[];
}

// A feature's artwork is one layer in a stack; swapping features crossfades
// the layers instead of remounting, so the frame never jumps or flashes.
function FeatureStack({
  features,
  active,
  ratio,
  showLabel = false,
}: {
  features: ReleaseFeature[];
  active: number;
  ratio: string;
  showLabel?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn("relative w-full overflow-hidden rounded-lg", ratio)}
    >
      {features.map((feature, i) => (
        <div
          key={feature.label}
          className={cn(
            "absolute inset-0 bg-[var(--surface)] transition-opacity duration-500 motion-reduce:transition-none",
            i === active ? "opacity-100" : "opacity-0",
          )}
        >
          {showLabel && (
            <span className="type-caption absolute bottom-4 left-4 text-muted-foreground">
              {feature.label}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function ReleaseRow({ release, flip }: { release: Release; flip: boolean }) {
  const [active, setActive] = useState(0);
  const feature = release.features[active];

  const info = (
    <div className="flex gap-4">
      <div className="w-20 shrink-0 md:hidden lg:block lg:w-28">
        <FeatureStack
          features={release.features}
          active={active}
          ratio="aspect-square"
        />
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="type-h4 text-foreground">{release.name}</h3>
          <span className="rounded-full border border-foreground/30 px-2 py-0.5 text-xs leading-none text-foreground [font-family:var(--font-diatype-mono),ui-monospace,monospace]">
            {release.month}
          </span>
        </div>
        <p
          className="type-body mt-2 min-h-[4.8em] text-pretty text-muted-foreground"
          aria-live="polite"
        >
          {feature.detail}
        </p>
        <div
          className="mt-4 flex flex-wrap gap-2"
          role="group"
          aria-label={`${release.name} features`}
        >
          {release.features.map((f, i) => (
            <button
              key={f.label}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-label={f.label}
              title={f.label}
              className={cn(
                "grid size-8 place-items-center rounded-md border text-xs tabular-nums transition-colors [font-family:var(--font-diatype-mono),ui-monospace,monospace]",
                i === active
                  ? "border-foreground/60 text-foreground"
                  : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground",
              )}
            >
              {/* Numbers rather than names: the feature's name is in the label
                  and the description, so the control stays quiet. */}
              {i + 1}
            </button>
          ))}
        </div>
        <Link
          href={release.href}
          className="type-caption mt-6 inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
        >
          Read the release
          <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );

  return (
    <li className="grid gap-6 md:grid-cols-3 md:items-start md:gap-6">
      <div
        className={cn(
          "md:col-span-2 md:grid md:grid-cols-2 md:gap-6",
          flip && "md:order-2",
        )}
      >
        <div>
          <FeatureStack
            features={release.features}
            active={active}
            ratio="aspect-[4/5]"
            showLabel
          />
        </div>
        <div className="hidden md:block">
          <FeatureStack
            features={release.features}
            active={active}
            ratio="aspect-[4/5]"
          />
        </div>
      </div>
      {info}
    </li>
  );
}

/**
 * The year's releases as an index the reader can play with: each row pairs a
 * large shot and a close-up with a short card, and the card's feature chips
 * swap the artwork and the description, so one row can show several things
 * without growing. Rows alternate sides to keep the long list from marching.
 */
export function ReleaseIndex({
  releases,
  className,
}: {
  releases: Release[];
  className?: string;
}) {
  return (
    <ol className={cn("flex flex-col gap-16 md:gap-24", className)}>
      {releases.map((release, i) => (
        <ReleaseRow key={release.name} release={release} flip={i % 2 === 1} />
      ))}
    </ol>
  );
}
