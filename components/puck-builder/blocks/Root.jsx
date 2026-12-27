import { Header } from "../components/Header.jsx";
import { Footer } from "../components/Footer.jsx";

export const Root = {
  fields: {
    title: {
      type: "text",
      label: "Page Title",
    },

    content: {
      type: "slot",
    },

    logo: {
      type: "text",
      label: "Header Logo",
    },
    logo_image: {
      type: "text",
      label: "Header Logo Image",
    },
    navigation: {
      type: "array",
      label: "Header Navigation",
      arrayFields: {
        label: {
          type: "text",
          label: "Link Label",
        },
        href: {
          type: "text",
          label: "Link URL",
        },
      },
      defaultItemProps: {
        label: "New Link",
        href: "/",
      },
    },

    footerColumns: {
      type: "array",
      label: "Footer Columns",
      arrayFields: {
        title: {
          type: "text",
          label: "Column Title",
        },
        links: {
          type: "array",
          label: "Column Links",
          arrayFields: {
            label: {
              type: "text",
              label: "Link Label",
            },
            href: {
              type: "text",
              label: "Link URL",
            },
          },
          defaultItemProps: {
            label: "New Link",
            href: "/",
          },
        },
      },
      defaultItemProps: {
        title: "New Section",
        links: [],
      },
    },

    // Footer Social Media
    socialTitle: {
      type: "text",
      label: "Social Media Title",
    },

    socialLinks: {
      type: "array",
      label: "Footer Social Links",
      arrayFields: {
        platform: {
          type: "select",
          label: "Platform",
          options: [
            { label: "WhatsApp", value: "whatsapp" },
            { label: "Instagram", value: "instagram" },
            { label: "Facebook", value: "facebook" },
            { label: "LinkedIn", value: "linkedin" },
            { label: "YouTube", value: "youtube" },
            { label: "X / Twitter", value: "x" },
            { label: "GitHub", value: "github" },
            { label: "Pinterest", value: "pinterest" },
            { label: "Telegram", value: "telegram" },
          ],
        },
        href: {
          type: "text",
          label: "Platform URL",
        },
        label: {
          type: "text",
          label: "Accessible Label",
        },
      },
      defaultItemProps: {
        platform: "instagram",
        href: "https://instagram.com/",
        label: "Instagram",
      },
    },
  },

  defaultProps: {
    title: "My Page",
    logo: "LUMIÈRE JEWELS",
    logo_image:
      "https://images.unsplash.com/photo-1687204209659-3bded6aecd79?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80",

    navigation: [
      { label: "Home", href: "/" },
      { label: "Collections", href: "/collections" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],

    footerColumns: [
      {
        title: "Collections",
        links: [
          { label: "Rings", href: "/collections/rings" },
          { label: "Necklaces", href: "/collections/necklaces" },
          { label: "Earrings", href: "/collections/earrings" },
        ],
      },
      {
        title: "Customer Care",
        links: [
          { label: "Contact Us", href: "/contact" },
          { label: "Shipping", href: "/shipping" },
          { label: "Returns", href: "/returns" },
        ],
      },
      {
        title: "About Us",
        links: [
          { label: "Our Story", href: "/about" },
          { label: "Craftsmanship", href: "/craftsmanship" },
        ],
      },
    ],

    socialTitle: "Follow Us",

    socialLinks: [
      {
        platform: "whatsapp",
        href: "https://wa.me/919876543210",
        label: "WhatsApp",
      },
      {
        platform: "instagram",
        href: "https://instagram.com/yourusername",
        label: "Instagram",
      },
      {
        platform: "x",
        href: "https://x.com/yourusername",
        label: "X",
      },
      {
        platform: "facebook",
        href: "https://facebook.com/yourusername",
        label: "Facebook",
      },
    ],
  },

  render: ({
    puck: { isEditing },
    content: Content,
    logo,
    logo_image = "https://unsplash.com/photos/a-blue-and-white-hp-logo-on-a-blue-background-BNXV5sR0RMc",
    navigation = [],
    footerColumns = [],
    socialTitle = "Follow Us",
    socialLinks = [],
  }) => {
    return (
      <div className="Root flex min-h-screen flex-col bg-[var(--site-color-background)] font-[var(--site-font-sans)] text-[length:var(--site-text-body)] leading-[1.6] text-[var(--site-color-text)] antialiased">
        <Header
          logo={logo}
          navigation={navigation}
          editMode={isEditing}
          logo_image={logo_image}
        />

        <Content />

        <Footer>
          {footerColumns.map((column, index) => (
            <Footer.List key={index} title={column.title}>
              {(column.links || []).map((link, linkIndex) => (
                <Footer.Link key={linkIndex} href={link.href}>
                  {link.label}
                </Footer.Link>
              ))}
            </Footer.List>
          ))}

          {/* Social Media */}
          {socialLinks.length > 0 && (
            <Footer.Socials title={socialTitle}>
              {socialLinks.map((social, index) => (
                <Footer.SocialLink
                  key={index}
                  platform={social.platform}
                  href={social.href}
                  label={social.label || social.platform}
                />
              ))}
            </Footer.Socials>
          )}
        </Footer>
      </div>
    );
  },
};

export default Root;
