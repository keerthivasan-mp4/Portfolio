import React, { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggleButton"; // adjust the path if your toggle lives elsewhere

// 1. Edit this list. Every href must match a section id on your page.
const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // While the menu is open: lock page scroll, focus the first link,
  // close on Escape, keep Tab inside the menu, and close if the screen grows to desktop.
  useEffect(() => {
    if (!open) return;

    document.documentElement.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;

      const inside = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []
      );
      const items = [btnRef.current, ...inside].filter((el): el is HTMLElement => !!el);
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onChange);

    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  // Used by every link (desktop, mobile, logo): close the menu, then scroll to the section.
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.documentElement.style.overflow = ""; // unlock right away so scrolling works
    setOpen(false);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
    const target = href === "#" ? null : document.querySelector(href);

    if (target) target.scrollIntoView({ behavior, block: "start" });
    else window.scrollTo({ top: 0, behavior });

    history.replaceState(null, "", href === "#" ? window.location.pathname : href);
  };

  const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

  return (
    <header className="sticky top-0 z-50 bg-bg">
      <nav
        aria-label="Primary"
        className="flex h-16 items-center justify-between px-6 md:px-16 lg:px-24"
      >
        {/* 2. Replace "Your Name" */}
        <a
          href="#"
          onClick={(e) => handleNav(e, "#")}
          className={`font-medium text-text ${focusRing}`}
        >
         Keerthi Vasan.J
        </a>

        {/* Tablet and desktop: inline links + theme toggle */}
        <ul className="hidden md:flex items-center gap-7 text-sm text-text-2">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => handleNav(e, l.href)}
                className={`transition-colors hover:text-accent ${focusRing}`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <ThemeToggle />
          </li>
        </ul>

        {/* Phones: hamburger, top-right. -mr-2.5 lines the icon up with the page padding. */}
        <button
          ref={btnRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className={`-mr-2.5 grid h-11 w-11 place-items-center text-text md:hidden ${focusRing}`}
        >
          <span className="relative block h-3 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 h-0.5 w-full bg-current transition-all duration-200 motion-reduce:transition-none ${
                open ? "top-1.25 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-full bg-current transition-all duration-200 motion-reduce:transition-none ${
                open ? "top-1.25 -rotate-45" : "top-1.25"
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Phone menu: all links + theme toggle */}
      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto overscroll-contain border-t border-border bg-bg px-6 pt-2 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:hidden"
        >
          <ul className="flex flex-col divide-y divide-border border-b border-border">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => handleNav(e, l.href)}
                  className={`block py-5 font-serif text-4xl tracking-tight text-text transition-colors hover:text-accent focus-visible:text-accent ${focusRing}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between py-3 text-text-2">
            <span className="text-sm">Theme</span>
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
