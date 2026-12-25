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
  },

  defaultProps: {
    title: "My Page",
    logo: "LUMIÈRE JEWELS",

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
  },

  render: ({
    puck: { isEditing },
    content: Content,
    logo,
    navigation = [],
    footerColumns = [],
  }) => {
    return (
      <div className="Root flex min-h-screen flex-col bg-[var(--site-color-background)] font-[var(--site-font-sans)] text-[length:var(--site-text-body)] leading-[1.6] text-[var(--site-color-text)] antialiased">
        <Header logo={logo} navigation={navigation} editMode={isEditing} />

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
        </Footer>
      </div>
    );
  },
};

export default Root;
