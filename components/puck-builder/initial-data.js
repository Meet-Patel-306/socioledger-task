import { performanceData, performancePath } from "./fixtures/performance";

export const initialData = {
  "/": {
    content: [
      {
        type: "Hero",
        props: {
          layout: "split",
          background: "default",
          backdrop: "none",
          padding: "160px",
          eyebrow: "TIMELESS ELEGANCE",
          title: "Jewellery That Tells Your Story",
          description:
            "<p>Discover thoughtfully crafted jewellery designed to celebrate every moment. From everyday essentials to statement pieces, find something uniquely yours.</p>",
          buttons: [
            {
              label: "Explore Collection",
              href: "#collections",
              variant: "primary",
            },
            {
              label: "Our Story",
              href: "/about",
              variant: "secondary",
            },
          ],
          id: "Hero-jewellery-home",
          image: {
            source: {
              src: "https://images.unsplash.com/photo-1687204209659-3bded6aecd79?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2670&q=80",
              alt: "Aerial view of a city",
            },
            mode: "image",
            content: [],
          },
        },
        readOnly: {
          title: false,
          description: false,
        },
      },

      {
        type: "FeatureGrid",
        props: {
          cards: [
            {
              type: "Card",
              props: {
                id: "Card-jewellery-rings",
                title: "Elegant Rings",
                description:
                  "Discover beautifully designed rings for engagements, celebrations, and everyday elegance.",
                icon: "gem",
                mode: "flat",
                layout: {
                  grow: true,
                  spanCol: 1,
                  spanRow: 1,
                  padding: "0px",
                },
              },
            },
            {
              type: "Card",
              props: {
                id: "Card-jewellery-necklaces",
                title: "Necklaces",
                description:
                  "From delicate chains to statement pendants, find the perfect finishing touch.",
                icon: "heart",
                mode: "flat",
                layout: {
                  grow: true,
                  spanCol: 1,
                  spanRow: 1,
                  padding: "0px",
                },
              },
            },
            {
              type: "Card",
              props: {
                id: "Card-jewellery-earrings",
                title: "Earrings",
                description:
                  "Explore timeless studs, elegant drops, and modern designs for every occasion.",
                icon: "sparkles",
                mode: "flat",
                layout: {
                  grow: true,
                  spanCol: 1,
                  spanRow: 1,
                  padding: "0px",
                },
              },
            },
          ],
          background: "default",
          backdrop: "none",
          padding: "120px",
          columns: 3,
          title: "Discover Your Signature Style",
          description:
            "Explore our curated jewellery collections, thoughtfully designed to complement your individuality.",
          id: "FeatureGrid-jewellery-collections",
          cardMode: "flat",
        },
      },

      {
        type: "Stats",
        props: {
          layout: "split",
          background: "inverse",
          backdrop: "none",
          padding: "120px",
          title: "Crafted With Care, Worn With Love",
          description:
            "Every piece reflects our passion for quality, timeless design, and meaningful craftsmanship. We believe jewellery should be more than an accessory — it should be part of your story.",
          items: [
            {
              value: "100%",
              label: "Quality Focused",
            },
            {
              value: "500+",
              label: "Unique Designs",
            },
            {
              value: "10K+",
              label: "Happy Customers",
            },
            {
              value: "24/7",
              label: "Customer Support",
            },
          ],
          id: "Stats-jewellery",
          buttons: [
            {
              label: "Discover Our Story",
              href: "/about",
              variant: "secondary",
            },
          ],
        },
      },

      {
        type: "FeatureGrid",
        props: {
          cards: [
            {
              type: "Card",
              props: {
                id: "Card-jewellery-gifting",
                title: "Perfect for Gifting",
                description:
                  "Make birthdays, anniversaries, and special moments unforgettable with meaningful jewellery.",
                icon: "gift",
                mode: "card",
                layout: {
                  grow: false,
                  spanCol: 1,
                  spanRow: 1,
                  padding: "0px",
                },
              },
            },
            {
              type: "Card",
              props: {
                id: "Card-jewellery-quality",
                title: "Quality Craftsmanship",
                description:
                  "We focus on thoughtful designs, carefully selected materials, and beautiful finishing.",
                icon: "award",
                mode: "card",
                layout: {
                  grow: false,
                  spanCol: 1,
                  spanRow: 1,
                  padding: "0px",
                },
              },
            },
            {
              type: "Card",
              props: {
                id: "Card-jewellery-design",
                title: "Timeless Designs",
                description:
                  "Find versatile pieces that bring elegance to everyday outfits and special occasions.",
                icon: "crown",
                mode: "card",
                layout: {
                  grow: false,
                  spanCol: 1,
                  spanRow: 1,
                  padding: "0px",
                },
              },
            },
            {
              type: "Card",
              props: {
                id: "Card-jewellery-delivery",
                title: "Careful Delivery",
                description:
                  "Your jewellery deserves special care, from our collection to your doorstep.",
                icon: "package-check",
                mode: "card",
                layout: {
                  grow: false,
                  spanCol: 1,
                  spanRow: 1,
                  padding: "0px",
                },
              },
            },
          ],
          background: "subtle",
          backdrop: "none",
          padding: "120px",
          columns: 2,
          title: "The Details Make the Difference",
          description:
            "More than beautiful designs, we bring you a thoughtful jewellery shopping experience.",
          id: "FeatureGrid-jewellery-benefits",
          cardMode: "card",
        },
      },

      {
        type: "CTA",
        props: {
          layout: "centered",
          background: "default",
          backdrop: "none",
          padding: "160px",
          title: "Find Something Extraordinary",
          description:
            "Celebrate your moments with jewellery that feels personal, beautiful, and timeless. Explore the collection today.",
          buttons: [
            {
              label: "Shop the Collection",
              href: "/shop",
              variant: "primary",
            },
            {
              label: "Contact Us",
              href: "/contact",
              variant: "secondary",
            },
          ],
          id: "CTA-jewellery-home",
        },
      },
    ],

    root: {
      props: {
        title: "LUMIÈRE JEWELS | Timeless Jewellery",
      },
    },

    zones: {},
  },

  "/pricing": {
    content: [],
    root: {
      props: {
        title: "Collections | LUMIÈRE JEWELS",
      },
    },
    zones: {},
  },

  "/about": {
    content: [],
    root: {
      props: {
        title: "Our Story | LUMIÈRE JEWELS",
      },
    },
    zones: {},
  },
};

export const getInitialData = (path) => {
  if (path === performancePath) {
    return performanceData;
  }

  return initialData[path] || {};
};
