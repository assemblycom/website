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
      className="absolute bottom-4 right-4 flex size-8 items-center justify-center rounded-full bg-background text-foreground transition-colors hover:bg-muted md:bottom-5 md:right-5"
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
