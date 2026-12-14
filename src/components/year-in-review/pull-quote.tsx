import { Newsreader } from "next/font/google";
import { cn } from "@/lib/utils";

// A free stand-in for Exposure, the serif in the quote this was modelled on;
// swapping in Exposure needs a web licence from 205TF.
const quoteSerif = Newsreader({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/**
 * A customer’s words set large and centred between two rules, with the
 * speaker in small type under it.
 */
export function PullQuote({
  text,
  name,
  role,
  className,
}: {
  text: string;
  name: string;
  role: string;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "flex flex-col items-center border-y border-border py-16 md:px-6 text-center md:py-24",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          quoteSerif.className,
          "text-5xl leading-none text-foreground",
        )}
      >
        “
      </span>
      <blockquote
        className={cn(
          quoteSerif.className,
          "mt-4 max-w-[48rem] text-pretty text-[1.625rem] leading-[1.2] md:text-balance md:leading-[1.15] tracking-[-0.02em] text-foreground md:text-[2.75rem]",
        )}
      >
        {text}
      </blockquote>
      <figcaption className="type-caption mt-8 text-muted-foreground">
        {name}, {role}
      </figcaption>
    </figure>
  );
}
