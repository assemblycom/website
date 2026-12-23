import Image from "next/image";
import { CustomerLogo } from "@/components/customers/customer-logos";

/**
 * The speaker's thumbnail on a customer quote: the firm's logo on a fixed white
 * tile when the quote has a `logoSlug`, otherwise the portrait. Shared by the
 * `md`-and-up row and the phone accordion so the two never disagree on which
 * one a page asked for.
 *
 * A LOGO GETS A WHITE TILE IN BOTH THEMES, with a fixed dark ink. bg-muted is
 * the card's own family, so a dark wordmark on it had no edge; and themed ink
 * on a fixed tile inverts to white on white in dark. Dark takes the portraits'
 * grey tile with a light mark instead of a paper one: an off-white tile was the
 * one light object on a dark page. The hairline holds its edge on a light
 * card.
 */
/**
 * Portraits shot on a coloured studio ground (lime, blue), cut out so the tile
 * behind them paints the ground instead: a neutral grey a step off the card in
 * each theme, rather than a colour baked into the photograph. Cut with Flora's
 * background removal; the originals stay in use everywhere else.
 */
const CUTOUTS: Record<string, string> = {
  "/images/customers/collective-cpa.jpg":
    "/images/customers/cutouts/collective-cpa.webp",
  "/images/customers/advertai-marketing.jpg":
    "/images/customers/cutouts/advertai-marketing.webp",
  "/images/customers/heritage-law-partners.jpg":
    "/images/customers/cutouts/heritage-law-partners.webp",
  "/images/customers/zen-aegis-hero2.jpg":
    "/images/customers/cutouts/zen-aegis-hero2.webp",
  // Flora's mask on the original photo (its own output is palette PNG), eroded
  // a pixel and unmixed from the light studio ground so no white rim shows.
  "/images/customers/capital-one-hero.jpg":
    "/images/customers/cutouts/capital-one-hero.webp",
  // Shot on periwinkle; cut with macOS Vision's subject mask, eroded and
  // unmixed from the periwinkle so no light rim shows in dark.
  "/images/customers/orca-accounting.jpg":
    "/images/customers/cutouts/orca-accounting-v2.webp",
};

export function QuoteThumb({
  logoSlug,
  image,
  className,
  logoPadding,
  sizes,
}: {
  logoSlug?: string;
  image: string;
  /** Box size and radius, e.g. "size-[72px] rounded-lg". */
  className: string;
  /** Inset for the wordmark, so it reads as a logo rather than as cropped. */
  logoPadding: string;
  /** Declared well above the box: object-cover scales by the short side and a
   *  retina screen doubles it again. */
  sizes: string;
}) {
  const cutout = CUTOUTS[image];
  return (
    <div
      className={`relative shrink-0 overflow-hidden ${className} ${
        logoSlug
          ? "bg-white text-[#1B1F24] ring-1 ring-inset ring-black/[0.06] [[data-theme=dark]_&]:bg-[var(--mock-raise)] [[data-theme=dark]_&]:text-[#e5e5e5] [[data-theme=dark]_&]:ring-0"
          : cutout
            ? "bg-[var(--surface-2)] [[data-theme=dark]_&]:bg-[var(--mock-raise)]"
            : "bg-muted [[data-theme=dark]_&]:bg-white/[0.06]"
      }`}
    >
      {logoSlug ? (
        <div
          className={`flex h-full w-full items-center justify-center ${logoPadding}`}
        >
          <CustomerLogo slug={logoSlug} fit />
        </div>
      ) : (
        <Image
          src={cutout ?? image}
          alt=""
          fill
          sizes={sizes}
          quality={90}
          className="object-cover object-top"
        />
      )}
    </div>
  );
}
