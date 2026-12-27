"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

/**
 * Normalize paths for active navigation detection.
 */
const normalizePath = (path = "/") => {
  const normalized = path.replace("/edit", "") || "/";

  return normalized.endsWith("/") && normalized !== "/"
    ? normalized.slice(0, -1)
    : normalized;
};

/**
 * Navigation item.
 */
const NavItem = ({
  label,
  href,
  currentPath,
  editMode,
  mobile = false,
  onNavigate,
}) => {
  const isActive = normalizePath(currentPath) === normalizePath(href);

  const handleClick = (e) => {
    if (editMode) {
      e.preventDefault();
      return;
    }

    onNavigate?.();
  };

  return (
    <a
      href={editMode ? undefined : href || "/"}
      onClick={handleClick}
      aria-current={isActive ? "page" : undefined}
      className={`
        relative inline-flex items-center
        text-sm font-medium no-underline
        transition-colors duration-200
        focus-visible:outline-2 focus-visible:outline-offset-4
        focus-visible:outline-current

        ${
          mobile
            ? "w-full rounded-lg px-4 py-3 hover:bg-[var(--site-color-border)]"
            : "py-2 whitespace-nowrap"
        }

        ${
          isActive
            ? "text-[var(--site-color-text)]"
            : "text-[var(--site-color-text-muted)] hover:text-[var(--site-color-text)]"
        }
      `}
    >
      {label}

      {!mobile && (
        <span
          className={`
            absolute inset-x-0 -bottom-1 h-0.5 rounded-full
            bg-[var(--site-color-accent)]
            transition-transform duration-200
            ${isActive ? "scale-x-100" : "scale-x-0"}
          `}
        />
      )}
    </a>
  );
};

/**
 * Main website header.
 */
const Header = ({
  editMode = false,
  navigation = undefined,
  logo = "LOGO",
  logo_image = undefined,
}) => {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu when route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navItem = [
    { label: "Home", href: "/" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
  ];

  const navigationItems = navigation?.length ? navigation : navItem;

  return (
    <div className="sticky top-0 z-50 w-full border-b border-[var(--site-color-border)] bg-[var(--site-color-background)]/90 backdrop-blur-xl">
      <header className="mx-auto flex min-h-[72px] max-w-[1280px] items-center gap-3 px-4 py-3 md:px-5">
        {/* Logo */}
        {logo_image && (
          <a
            href={editMode ? undefined : "/"}
            onClick={(e) => {
              if (editMode) e.preventDefault();
            }}
            className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full"
            aria-label="Home"
          >
            <img
              src={logo_image}
              alt={`${logo} logo`}
              className="h-full w-full rounded-full object-cover"
            />
          </a>
        )}

        {/* Brand Name */}
        <a
          href={editMode ? undefined : "/"}
          onClick={(e) => {
            if (editMode) e.preventDefault();
          }}
          className="min-w-0 truncate text-xl font-black tracking-[-0.04em] text-[var(--site-color-text)] no-underline md:text-[22px]"
          aria-label="Home"
        >
          {logo}
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="ml-auto hidden items-center gap-5 md:flex lg:gap-8"
        >
          {navigationItems.map((item, index) => (
            <NavItem
              key={index}
              label={item.label}
              href={item.href}
              currentPath={pathname}
              editMode={editMode}
            />
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[var(--site-color-text)] transition-colors hover:bg-[var(--site-color-border)] md:hidden"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[var(--site-color-border)] bg-[var(--site-color-background)] px-4 py-3 shadow-lg md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-[1280px] flex-col gap-1"
          >
            {navigationItems.map((item) => (
              <NavItem
                key={item.label}
                label={item.label}
                href={item.href}
                currentPath={pathname}
                editMode={editMode}
                mobile
                onNavigate={() => setMenuOpen(false)}
              />
            ))}
          </nav>
        </div>
      )}
    </div>
  );
};

export { Header };
export default Header;
