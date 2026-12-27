import { Section } from "./Section";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
  FaGithub,
  FaPinterestP,
  FaTelegram,
} from "react-icons/fa6";

const socialIcons = {
  whatsapp: FaWhatsapp,
  instagram: FaInstagram,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  x: FaXTwitter,
  github: FaGithub,
  pinterest: FaPinterestP,
  telegram: FaTelegram,
};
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
 * Footer social media link.
 */
const FooterSocialLink = ({
  platform,
  href,
  label,
  icon: CustomIcon,
  className = "",
}) => {
  const Icon = CustomIcon || socialIcons[platform?.toLowerCase()];

  if (!Icon || !href) return null;

  return (
    <a
      href={href}
      aria-label={label || platform}
      title={label || platform}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        inline-flex h-10 w-10 items-center justify-center
        rounded-full
        border border-[var(--site-color-border)]
        text-[var(--site-color-text-muted)]
        transition-all duration-200
        hover:bg-[var(--site-color-text)]
        hover:text-[var(--site-color-background)]
        hover:border-[var(--site-color-text)]
        ${className}
      `}
    >
      <Icon size={18} />
    </a>
  );
};

/**
 * Footer social media container.
 */
const FooterSocials = ({ children, title = "Follow Us", className = "" }) => {
  return (
    <div className={className}>
      <h3 className="mb-3 text-sm font-semibold text-[var(--site-color-text)]">
        {title}
      </h3>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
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

      <div className="px-5 py-8 sm:px-8 sm:py-10">
        <Section>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 py-6">
            {children}
          </div>
        </Section>
      </div>
    </footer>
  );
};

// Compound component API
Footer.List = FooterList;
Footer.Link = FooterLink;
Footer.Socials = FooterSocials;
Footer.SocialLink = FooterSocialLink;

export { Footer };
export default Footer;
