import { SIGNUP_URL } from "@/lib/constants";

// Plain closing CTA — the floating cursor-parallax industry chips were removed;
// just the pitch and one action, mirroring the pricing/security pages. The copy
// is the pricing page's, word for word, so every page closes the same way.
export function CustomersCta() {
  return (
    <section className="px-6 py-16 text-center md:py-24">
      <h2 className="type-display mx-auto max-w-md text-balance text-foreground md:max-w-2xl">
        Build the firm only you can build
      </h2>
      <p className="type-lead mx-auto mt-5 max-w-sm text-balance text-muted-foreground sm:max-w-xl">
        Stop stitching together tools that were never meant to fit. Run and
        build everything in one place.
      </p>
      <a
        href={SIGNUP_URL}
        className="mx-auto mt-8 block w-full max-w-xs rounded-full border border-transparent bg-foreground px-4 py-3 sm:py-1.5 text-center text-sm text-background transition-opacity hover:opacity-90 sm:inline-block sm:w-auto [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900"
      >
        Get started
      </a>
    </section>
  );
}
