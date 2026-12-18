import { PhoneShell } from "@/components/home/phone-shell";

/**
 * A solutions hero's product shot in the right device for the screen: on a
 * phone, a phone (the same frame /client-portal's hero uses, cropped by the
 * tray at its foot); from md, the window running off the tray's foot.
 *
 * The screen is drawn twice, once per frame. Both are static, so there is
 * nothing to keep in step between them.
 */
export function HeroDevice({
  children,
  windowInner = "h-[520px] md:h-[560px]",
}: {
  children: React.ReactNode;
  /** Height of the box the screen is drawn in inside the window, from md. */
  windowInner?: string;
}) {
  return (
    <>
      <div className="relative mx-auto h-[290px] overflow-hidden md:hidden">
        <div className="mx-auto w-full max-w-[260px]">
          <PhoneShell
            melt={false}
            sideButtons={false}
            squareFoot
            screenBg="bg-[var(--mock-window)]"
          >
            {/* The phone is the frame, so the window's own border and rounded
                top go: two frames nested read as a window in a window. */}
            <div className="relative min-h-0 flex-1 [&_.mock-edge]:rounded-none [&_.mock-edge]:border-0">
              {children}
            </div>
          </PhoneShell>
        </div>
      </div>
      <div className="relative mx-auto h-[391px] max-w-[1040px] overflow-hidden rounded-t-xl max-md:hidden">
        <div className={`absolute inset-x-0 top-0 ${windowInner}`}>{children}</div>
      </div>
    </>
  );
}
