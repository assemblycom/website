"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  isNavGroup,
  type NavEntry,
  type NavGroup,
  type NavItem,
} from "@/lib/constants";
import { ANNOUNCEMENT } from "@/lib/announcement";

// Pointer intent: leaving the trigger on the way to the panel shouldn't close
// it, and neither should crossing a neighbouring trigger at speed.
const CLOSE_DELAY_MS = 140;

// Marks the trigger row and the panel as one menu for the outside-click check.
// The panel is no longer a child of its trigger — it is a full-bleed sheet
// rendered at the header — so "inside the menu" can't be a single ref's subtree.
const MENU_ATTR = "data-nav-menu";

type MenuState = {
  /** Label of the group whose panel is open, or null when none is. */
  label: string | null;
  /** True when this open came straight off another open panel. */
  handoff: boolean;
};

type MenuContext = {
  state: MenuState;
  open: (label: string) => void;
  toggle: (label: string) => void;
  /** Close after the pointer-intent delay, unless something else opened since. */
  closeSoon: (label: string) => void;
  close: () => void;
};

const NavMenuContext = createContext<MenuContext | null>(null);

function useMenu(component: string): MenuContext {
  const menu = useContext(NavMenuContext);
  if (!menu) throw new Error(`${component} must be inside NavDropdownGroup`);
  return menu;
}

/**
 * Holds "which panel is open" for the whole nav row, so moving between two
 * triggers is one switch rather than two independent open/close animations
 * racing each other across different x positions.
 *
 * Wrap the header's whole content — the triggers AND the panel — since the two
 * are siblings rather than parent and child.
 */
export function NavDropdownGroup({
  children,
  onOpenChange,
}: {
  children: React.ReactNode;
  /** Told when any panel opens or the last one closes, for a bar that has to
   *  restyle itself over the sheet (light contents over a photo, say). */
  onOpenChange?: (open: boolean) => void;
}) {
  const [state, setState] = useState<MenuState>({
    label: null,
    handoff: false,
  });
  const anyOpen = Boolean(state.label);
  useEffect(() => onOpenChange?.(anyOpen), [anyOpen, onOpenChange]);
  const pathname = usePathname();
  // One timer for the row, not one per trigger: a per-trigger timer set on the
  // way out of Product would still be pending when Resources opened, and firing
  // it closed the panel the pointer was already inside.
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // A panel left open across a navigation would hang over the new page. Closed
  // during render off the route rather than in an effect, so the panel is gone
  // in the same paint that shows the new page.
  const [routeWhenOpened, setRouteWhenOpened] = useState(pathname);
  if (routeWhenOpened !== pathname) {
    setRouteWhenOpened(pathname);
    if (state.label) setState({ label: null, handoff: false });
  }

  const value = useMemo<MenuContext>(
    () => ({
      state,
      open: (label) => {
        clearTimeout(closeTimer.current);
        setState((prev) =>
          prev.label === label ? prev : { label, handoff: prev.label !== null },
        );
      },
      toggle: (label) => {
        clearTimeout(closeTimer.current);
        setState((prev) =>
          prev.label === label
            ? { label: null, handoff: false }
            : { label, handoff: prev.label !== null },
        );
      },
      closeSoon: (label) => {
        clearTimeout(closeTimer.current);
        closeTimer.current = setTimeout(() => {
          // Anything that opened since this was scheduled owns the row now.
          setState((prev) =>
            prev.label === label ? { label: null, handoff: false } : prev,
          );
        }, CLOSE_DELAY_MS);
      },
      close: () => {
        clearTimeout(closeTimer.current);
        setState({ label: null, handoff: false });
      },
    }),
    [state],
  );

  // Escape and click-away live here rather than on each trigger: the panel sits
  // outside every trigger's subtree, so "did this land inside the menu" is a
  // question about the marked elements, not about one wrapper's descendants.
  const openLabel = state.label;
  useEffect(() => {
    if (!openLabel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") value.close();
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest?.(`[${MENU_ATTR}]`)) value.close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openLabel, value]);

  return (
    <NavMenuContext.Provider value={value}>{children}</NavMenuContext.Provider>
  );
}

/**
 * The bar's bottom hairline, drawn as an element rather than a border on the
 * header so it can fade in on scroll. It stays put while a menu is open: the
 * menu is a card floating below the bar, not a sheet joined to it.
 *
 * Dark takes the page grid's line tone (#262626, GRID_LINE in grid-lines.tsx),
 * not #383838: the bar's line meets the grid's rails and rules, and at the
 * brighter value it read as lit beside them rather than as the same hairline.
 */
export function NavBarBorder({
  visible = true,
  easeClassName = "duration-150",
}: {
  /** Off at the top of the page, on once the bar is over content. */
  visible?: boolean;
  /** The scroll fade rides the bar's own curve. */
  easeClassName?: string;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-[6] border-b border-border transition-opacity [[data-theme=dark]_&]:border-[#262626] ${easeClassName} ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}

/**
 * One grouped nav entry's trigger. The panel it opens is rendered by
 * NavMegaPanel at the header, so this is only the button and its hover intent.
 * Must sit inside NavDropdownGroup.
 */
export function NavDropdown({
  group,
  triggerClassName,
}: {
  group: NavGroup;
  triggerClassName: string;
}) {
  const menu = useMenu("NavDropdown");
  const open = menu.state.label === group.label;

  return (
    <div
      {...{ [MENU_ATTR]: "" }}
      onMouseEnter={() => menu.open(group.label)}
      onMouseLeave={() => menu.closeSoon(group.label)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => menu.toggle(group.label)}
        className={triggerClassName}
      >
        {group.label}
      </button>
    </div>
  );
}

// The small grey heading over each column. One constant so the group columns and
// the Latest column can never drift apart.
const COLUMN_LABEL = "type-caption text-muted-foreground";

/**
 * The panel's links, grouped into the labelled columns their `section` names.
 *
 * Order comes from the items themselves — the first item of a section fixes that
 * column's position — so the nav data reads top-to-bottom as it renders
 * left-to-right. A group whose items declare no section stays one column, headed
 * by the group's own label.
 */
function columnsOf(group: NavGroup): { label?: string; items: NavItem[] }[] {
  const columns: { label?: string; items: NavItem[] }[] = [];
  for (const item of group.items) {
    const existing = columns.find((column) => column.label === item.section);
    if (existing) existing.items.push(item);
    else columns.push({ label: item.section, items: [item] });
  }
  return columns;
}

/**
 * One link in a panel column: its name at full ink over a muted one-line
 * description, the way linear.app sets its menu. Hover lays a soft tile behind
 * the whole link rather than recolouring the text, again as Linear does, so the
 * two lines keep their contrast while the target reads as one block.
 */
function PanelLink({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  const cls =
    "-mx-3 block rounded-lg px-3 py-2 transition-colors hover:bg-foreground/[0.04]";
  const body = (
    <>
      {/* 14px, the bar's own size: at 15 the panel read larger than the
          links that open it. */}
      <span className="block text-[14px] leading-5 text-foreground">
        {item.label}
      </span>
      {item.description ? (
        <span className="block whitespace-nowrap text-[14px] leading-5 text-muted-foreground">
          {item.description}
        </span>
      ) : null}
    </>
  );
  if (item.external) {
    return (
      <a
        href={item.href}
        target={item.newTab ? "_blank" : undefined}
        rel={item.newTab ? "noopener noreferrer" : undefined}
        className={cls}
        onClick={onNavigate}
      >
        {body}
      </a>
    );
  }
  return (
    <Link href={item.href} className={cls} onClick={onNavigate}>
      {body}
    </Link>
  );
}

/**
 * The open group's panel, in linear.app's shape: a card floating under the
 * bar, holding an inner panel whose columns are split by hairlines. A group
 * marked `announce` adds the current announcement as a footer row under it.
 *
 * Renders as a child of the sticky <header> so `top-full` resolves against the
 * bar, and sits on the header's own rail so it starts under the logo.
 */
export function NavMegaPanel({
  entries,
  railClassName,
}: {
  entries: NavEntry[];
  /** The header's own rail, so the card starts under the logo. */
  railClassName: string;
}) {
  const menu = useMenu("NavMegaPanel");
  const openLabel = menu.state.label;

  const openGroup =
    entries.find(
      (entry): entry is NavGroup =>
        isNavGroup(entry) && entry.label === openLabel,
    ) ?? null;

  // The panel fades OUT as well as in, so it has to keep drawing the group it
  // was showing after that group stops being the open one.
  const [shown, setShown] = useState<NavGroup | null>(openGroup);
  if (openGroup && openGroup !== shown) setShown(openGroup);

  const open = Boolean(openGroup);
  // Handing off between triggers only swaps what the card holds; replaying the
  // fade on every switch read as lag.
  const instant = menu.state.handoff;

  if (!shown) return null;

  return (
    // z-20 keeps the card above the bar's frosted band, which hangs past the
    // bar's bottom edge and would otherwise blur across the card's top.
    <div
      aria-hidden={!open}
      className={`pointer-events-none absolute inset-x-0 top-full z-20 ${
        instant ? "" : "transition-opacity duration-150"
      } ${open ? "opacity-100" : "opacity-0"}`}
    >
      <div className={`mx-auto ${railClassName}`}>
        <div
          {...{ [MENU_ATTR]: "" }}
          onMouseEnter={() => menu.open(shown.label)}
          onMouseLeave={() => menu.closeSoon(shown.label)}
          className={`${
            open ? "pointer-events-auto" : ""
          } mt-2 w-fit max-w-full rounded-2xl border border-border bg-[var(--surface)] p-1.5 [[data-theme=dark]_&]:bg-background shadow-[0_1px_3px_rgba(16,16,16,0.06),0_24px_56px_-12px_rgba(16,16,16,0.22)] [[data-theme=dark]_&]:border-white/10 [[data-theme=dark]_&]:shadow-[0_16px_40px_rgba(0,0,0,0.5)]`}
        >
          {/* Every group shares one grid cell, the closed ones `invisible`
              rather than unmounted, so the card is always as big as the
              largest menu and never resizes while hovering across triggers.
              `invisible` also drops the hidden links from the tab order. */}
          <div className="grid rounded-xl border border-foreground/[0.06] bg-[var(--surface)] [[data-theme=dark]_&]:border-white/[0.06]">
            {entries.filter(isNavGroup).map((group) => {
              const current = group.label === shown.label;
              return (
                <div
                  key={group.label}
                  aria-hidden={!current}
                  className={`col-start-1 row-start-1 flex divide-x divide-border [[data-theme=dark]_&]:divide-white/[0.06] ${
                    current ? "" : "invisible"
                  }`}
                >
                  {columnsOf(group).map((column) => (
                    <div
                      key={column.label ?? group.label}
                      className="min-w-56 px-6 py-5"
                    >
                      <p className={COLUMN_LABEL}>
                        {column.label ?? group.label}
                      </p>
                      <ul className="mt-2 space-y-0.5">
                        {column.items.map((item) => (
                          <li key={item.href}>
                            <PanelLink item={item} onNavigate={menu.close} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
          {ANNOUNCEMENT && shown.announce ? (
            <Link
              href={ANNOUNCEMENT.href}
              onClick={menu.close}
              // The panel only fades when closed, so the link would stay a
              // hidden tab stop without this.
              tabIndex={open ? undefined : -1}
              aria-hidden={!open}
              className="group/news flex items-center justify-between gap-8 px-6 pb-3 pt-4 text-[14px]"
            >
              <span className="flex min-w-0 items-baseline gap-2">
                <span className="text-foreground">New</span>
                <span className="truncate text-muted-foreground">
                  {ANNOUNCEMENT.text}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
                {ANNOUNCEMENT.cta}
                <span
                  aria-hidden
                  className="transition-transform group-hover/news:translate-x-0.5"
                >
                  →
                </span>
              </span>
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
