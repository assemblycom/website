"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { CloseDots } from "./waitlist-dots";

// ─────────────────────────────────────────────────────────────────────────
// SHEET — a quiet modal panel of frosted glass: a right-hand panel from md
// up, a bottom sheet on phones, over a soft dim. Used for the waitlist FAQ and
// the skip-the-line request.
//
// It is a real dialog: role="dialog" + aria-modal, focus moves in and is
// trapped, Esc / the backdrop / "Close" all close it and focus returns to what
// opened it, the page behind is inert and its scroll is locked without a layout
// shift. Enter and exit are a short ease-out slide + fade; reduced motion cuts
// them.
// ─────────────────────────────────────────────────────────────────────────

const EXIT_MS = 350;

export function Sheet({
  open,
  onClose,
  title,
  children,
  restoreFocusTo,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Element to give focus back to on close (the control that opened it). */
  restoreFocusTo: React.RefObject<HTMLElement | null>;
}) {
  const [mounted, setMounted] = useState(false);
  const [entered, setEntered] = useState(false);
  const [prevOpen, setPrevOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // Mount as soon as it is asked for (adjusting state while rendering, rather
  // than from an effect), then flip to entered a couple of frames later so the
  // transition has a starting state to run from.
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) setMounted(true);
  }
  useEffect(() => {
    if (!open) return;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setEntered(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [open]);
  // After the exit transition, take it out of the tree.
  useEffect(() => {
    if (open || !mounted) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const id = window.setTimeout(
      () => {
        setMounted(false);
        setEntered(false);
      },
      reduce ? 0 : EXIT_MS,
    );
    return () => window.clearTimeout(id);
  }, [open, mounted]);
  const shown = open && entered;

  // While mounted: lock scroll (no layout shift), make the page inert, take focus.
  useEffect(() => {
    if (!mounted) return;
    const root = document.querySelector<HTMLElement>("[data-waitlist-root]");
    const body = document.body;
    const prevOverflow = body.style.overflow;
    const prevPad = body.style.paddingRight;
    const bar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (bar > 0) body.style.paddingRight = `${bar}px`;
    root?.setAttribute("inert", "");
    closeBtn.current?.focus({ preventScroll: true });
    const target = restoreFocusTo.current;
    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPad;
      root?.removeAttribute("inert");
      target?.focus({ preventScroll: true });
    };
  }, [mounted, restoreFocusTo]);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const f = Array.from(
        panel.current.querySelectorAll<HTMLElement>(
          "button, [href], summary, input, [tabindex]:not([tabindex='-1'])",
        ),
      ).filter(
        (n) =>
          n.offsetParent !== null &&
          n.tabIndex >= 0 &&
          !n.matches(":disabled") &&
          !n.closest("[inert]"),
      );
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      } else if (!panel.current.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  // The layer follows the part of the screen actually visible. On iPhone the
  // keyboard (and the page scroll it causes) doesn't resize the page, so a
  // drawer pinned to the page's bottom would sit behind the keyboard.
  useEffect(() => {
    const vv = window.visualViewport;
    const el = layer.current;
    if (!mounted || !vv || !el) return;
    const follow = () => {
      el.style.top = `${vv.offsetTop}px`;
      el.style.height = `${vv.height}px`;
    };
    follow();
    vv.addEventListener("resize", follow);
    vv.addEventListener("scroll", follow);
    return () => {
      vv.removeEventListener("resize", follow);
      vv.removeEventListener("scroll", follow);
    };
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <div
      ref={layer}
      data-theme="dark"
      className="fixed inset-x-0 top-0 z-[100] h-dvh text-foreground"
      onKeyDown={onKeyDown}
    >
      <div
        aria-hidden
        onClick={onClose}
        className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          shown ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`absolute inset-x-0 bottom-0 flex max-h-[88%] flex-col rounded-t-[20px] border-t border-border bg-background/60 backdrop-blur-2xl transition-[opacity,translate] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:inset-y-0 sm:left-auto sm:right-0 sm:max-h-none sm:w-[min(460px,100%)] sm:rounded-none sm:border-l sm:border-t-0 ${
          shown
            ? "translate-x-0 translate-y-0 opacity-100"
            : "translate-y-8 opacity-0 sm:translate-x-7 sm:translate-y-0"
        }`}
      >
        <div className="flex shrink-0 items-center justify-between gap-4 px-5 pb-5 pt-5 sm:px-7 sm:pb-6 sm:pt-7">
          <h2 className="type-h3">{title}</h2>
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="group -mr-3 grid size-11 shrink-0 cursor-pointer place-items-center text-foreground"
          >
            <CloseDots />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-[calc(28px+env(safe-area-inset-bottom))] sm:px-7">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
