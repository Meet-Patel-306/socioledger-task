import { Section } from "./Section";

/**
 * Footer navigation link.
 */
const FooterLink = ({ children, href, ...props }) => {
  const className = `
    block pb-2
    text-sm
    text-[var(--site-color-text-muted)]
    no-underline
    transition-colors duration-200
    hover:text-[var(--site-color-text)]
  `;

  if (!href) {
    return (
      <li>
        <span className={className} {...props}>
          {children}
        </span>
      </li>
    );
  }

  return (
    <li>
      <a href={href} className={className} {...props}>
        {children}
      </a>
    </li>
  );
};

/**
 * Footer navigation list.
 */
const FooterList = ({ children, title }) => {
  return (
    <div className="min-w-0">
      <h3 className="m-0 text-sm font-semibold text-[var(--site-color-text)]">
        {title}
      </h3>

      <ul className="m-0 list-none space-y-1 pt-3 pl-0">{children}</ul>
    </div>
  );
};

/**
 * Main footer component.
 */
const Footer = ({ children }) => {
  return (
    <footer className="border-t border-[var(--site-color-border)] bg-[var(--site-color-background)]">
      <h2 className="sr-only">Footer</h2>

      {/* Footer navigation */}
      <div className="px-5 py-8 sm:px-8 sm:py-10">
        <Section>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 py-6">
            {children}
          </div>
        </Section>
      </div>

      {/* Footer bottom */}
      {/* <div className="bg-[var(--site-color-background-subtle)] px-5 py-10 text-center text-sm text-[var(--site-color-text-muted)] sm:px-8 sm:py-14">
        Made by{" "}
        <a
          href="https://github.com/chrisvxd"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-inherit no-underline transition-opacity hover:opacity-70"
        >
          Chris Villa
        </a>
      </div> */}
    </footer>
  );
};

// Compound component API
Footer.List = FooterList;
Footer.Link = FooterLink;

export { Footer };
export default Footer;
