import { Button } from "./blocks/Button.jsx";
import { Card } from "./blocks/Card.jsx";
import { Grid } from "./blocks/Grid.jsx";
import { Hero } from "./blocks/Hero/index.jsx";
import { Heading } from "./blocks/Heading.jsx";
import { Flex } from "./blocks/Flex.jsx";
import { Logos } from "./blocks/Logos.jsx";
import { Stats } from "./blocks/Stats.jsx";
import { FeatureGrid } from "./blocks/FeatureGrid.jsx";
import { CTA } from "./blocks/CTA.jsx";
import { FAQ } from "./blocks/FAQ.jsx";
import { Steps } from "./blocks/Steps.jsx";
import { FeatureSplit } from "./blocks/FeatureSplit.jsx";
import { Bento } from "./blocks/Bento.jsx";
import { Text } from "./blocks/Text.jsx";
import { Space } from "./blocks/Space.jsx";
import { RichText } from "./blocks/RichText.jsx";

import { Product } from "./blocks/ProductBlock.jsx";
import { ContactInfo } from "./blocks/ContactInfo.jsx";
import { Map } from "./blocks/MapBlock.jsx";

import Root from "./blocks/Root.jsx";
import { initialData } from "./initial-data.js";

// We avoid the name config as Next.js gets confused.
export const conf = {
  root: Root,

  categories: {
    introduction: {
      title: "Introduction",
      components: ["Hero"],
    },

    content: {
      title: "Content",
      components: [
        "FeatureGrid",
        "Card",
        "CTA",
        "FAQ",
        "Steps",
        "FeatureSplit",
        "Bento",
      ],
    },

    socialProof: {
      title: "Social Proof",
      components: ["Logos", "Stats"],
    },

    layout: {
      components: ["Grid", "Flex", "Space"],
    },

    typography: {
      components: ["Heading", "Text", "RichText"],
    },

    interactive: {
      title: "Actions",
      components: ["Button"],
    },

    other: {
      title: "Other",
      components: ["Product", "ContactInfo", "Map"],
    },
  },

  components: {
    Button,
    Card,
    Grid,
    Hero,
    Heading,
    Flex,
    Logos,
    Stats,
    FeatureGrid,
    CTA,
    FAQ,
    Steps,
    FeatureSplit,
    Bento,
    Text,
    Space,
    RichText,
    Product,
    ContactInfo,
    Map,
  },
};

export const componentKey = Buffer.from(
  `${Object.keys(conf.components).join("-")}-${JSON.stringify({
    initialData,
  })}`,
).toString("base64");

export default conf;
