"use client";

import { usePathname } from "next/navigation";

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
const NavItem = ({ label, href, currentPath }) => {
  const isActive = normalizePath(currentPath) === normalizePath(href);

  const baseStyles = `
    relative inline-flex items-center
    py-2 text-sm font-medium
    no-underline whitespace-nowrap
    transition-colors duration-200
    focus-visible:outline-2 focus-visible:outline-offset-4
    focus-visible:outline-current
  `;

  return (
    <a
      href={href || "/"}
      aria-current={isActive ? "page" : undefined}
      className={`
        ${baseStyles}
        ${
          isActive
            ? "text-[var(--site-color-text)]"
            : "text-[var(--site-color-text-muted)] hover:text-[var(--site-color-text)]"
        }
      `}
    >
      {label}

      <span
        className={`
          absolute inset-x-0 -bottom-1 h-0.5 rounded-full
          bg-[var(--site-color-accent)]
          transition-transform duration-200
          ${isActive ? "scale-x-100" : "scale-x-0"}
        `}
      />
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
}) => {
  const pathname = usePathname() || "/";

  const navItem = [
    {
      label: "Home",
      href: editMode ? "" : "/",
    },
    {
      label: "Pricing",
      href: editMode ? "" : "/pricing",
    },
    {
      label: "About",
      href: editMode ? "" : "/about",
    },
  ];

  const navigationItems = navigation ? navigation : navItem;
  return (
    <div className="sticky top-0 z-50 w-full border-b border-[var(--site-color-border)] bg-[var(--site-color-background)]/85 backdrop-blur-xl">
      <header className="mx-auto flex max-w-[1280px] items-center px-4 py-4 md:px-5">
        {/* Logo */}
        <a
          href={editMode ? undefined : "/"}
          className="text-[22px] font-black tracking-[-0.04em] text-[var(--site-color-text)] no-underline"
          aria-label="Home"
        >
          {logo}
        </a>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="ml-auto flex items-center gap-5 lg:gap-8"
        >
          {navigationItems.map((item) => (
            <NavItem
              key={item.label}
              label={item.label}
              href={item.href}
              currentPath={pathname}
            />
          ))}
        </nav>
      </header>
    </div>
  );
};

export { Header };
export default Header;
