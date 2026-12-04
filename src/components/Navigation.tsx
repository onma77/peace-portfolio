"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./Navigation.module.css";

interface NavLink {
  label: string;
  href: string;
  /** Whether this is the primary CTA (Contact). */
  isCta?: boolean;
}

const NAV_LINKS: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact", isCta: true },
];

/**
 * Returns the active nav link label for the current path.
 * /projects/[slug] marks /projects active (prefix match on segments).
 */
function getActivePath(pathname: string): string {
  if (pathname === "/") return "/";
  const segments = pathname.split("/").filter(Boolean);
  // /projects/anything → /projects
  if (segments[0] === "projects") return "/projects";
  // /about, /contact → their exact paths
  if (segments[0] === "about" || segments[0] === "contact") {
    return `/${segments[0]}`;
  }
  return "/";
}

export default function Navigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const activePath = getActivePath(pathname);

  // Close the panel on Escape, returning focus to the button.
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        e.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    },
    [menuOpen],
  );

  // Close the panel on route change (usePathname triggers a re-render on nav).
  // We use a ref to track the previous pathname so we can close the panel
  // only when the pathname actually changes, not on every render.
  const prevPathnameRef = useRef<string>(pathname);
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setMenuOpen(false);
    }
  }, [pathname]);

  // Close the panel if the viewport is resized to ≥ 1024 px.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia("(min-width: 1024px)");
    const handler = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const handleLinkClick = useCallback(() => {
    setMenuOpen(false);
  }, []);

  return (
    <header className={styles.header} onKeyDown={handleKeyDown}>
      <div className={styles.headerInner}>
        {/* Identity link → / */}
        <Link
          href="/"
          className={styles.identity}
          aria-label="Peace Onma Oigoga — home"
        >
          Peace Onma Oigoga
        </Link>

        {/* Desktop inline nav (≥ 1024 px) */}
        <nav aria-label="Primary" className={styles.desktopNav}>
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => {
              const isActive = link.href === activePath;
              const linkClass = [
                styles.navLink,
                link.isCta ? styles.navLinkCta : "",
                isActive ? styles.navLinkActive : "",
              ]
                .filter(Boolean)
                .join(" ");
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={linkClass}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                    {isActive && <span aria-hidden="true" className={styles.activeIndicator} />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile disclosure menu (< 1024 px) */}
        <div className={styles.mobileNav}>
          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            onClick={toggleMenu}
          >
            <span className={styles.menuButtonLabel}>{menuOpen ? "Close menu" : "Menu"}</span>
            <svg
              className={styles.menuIcon}
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              width="24"
              height="24"
            >
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>

          {/* Panel: rendered in DOM; hidden when closed. Not a modal — no focus trap, no scroll lock. */}
          <div
            id="mobile-nav-panel"
            className={styles.panel}
            hidden={!menuOpen}
          >
            <ul className={styles.panelList}>
              {NAV_LINKS.map((link) => {
                const isActive = link.href === activePath;
                const linkClass = [
                  styles.panelLink,
                  link.isCta ? styles.panelLinkCta : "",
                  isActive ? styles.panelLinkActive : "",
                ]
                  .filter(Boolean)
                  .join(" ");
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={linkClass}
                      aria-current={isActive ? "page" : undefined}
                      onClick={handleLinkClick}
                    >
                      {link.label}
                      {isActive && <span aria-hidden="true" className={styles.activeIndicatorPanel} />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
