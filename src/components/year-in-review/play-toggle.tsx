import { cn } from "@/lib/utils";

/**
 * The round play/stop control in a picture's corner: stop skips to the end,
 * play runs the animation again from the top.
 */
export function PlayToggle({
  playing,
  onPlay,
  onStop,
}: {
  playing: boolean;
  onPlay: () => void;
  onStop: () => void;
}) {
  return (
    <button
      type="button"
      onClick={playing ? onStop : onPlay}
      aria-label={playing ? "Stop the animation" : "Play the animation"}
      className={cn(
        "absolute bottom-4 right-4 flex size-8 items-center justify-center rounded-full text-foreground transition-colors md:bottom-5 md:right-5",
        // Frosted glass with a hairline edge and a soft lift, so it stands off
        // the white bubbles and the gray card it can sit over.
        "bg-white/45 shadow-[0_2px_8px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-black/[0.07] backdrop-blur-md hover:bg-white/70",
        // In dark the white highlight and shadow read as a raised 3D button,
        // so it goes flat: a faint white fill with a hairline edge.
        "dark-ui:bg-white/[0.08] dark-ui:text-white dark-ui:shadow-none dark-ui:ring-white/[0.14] dark-ui:hover:bg-white/[0.14]",
      )}
    >
      {playing ? (
        <span className="size-[9px] rounded-[1.5px] bg-current" />
      ) : (
        <svg viewBox="0 0 12 12" aria-hidden className="ml-px size-[11px]">
          <path d="M3 1.8v8.4L10 6z" fill="currentColor" />
        </svg>
      )}
    </button>
  );
}
