import React from "react";
import { Section } from "../components/Section.jsx";
import { withLayout } from "../components/Layout.jsx";
import { FieldTabs } from "../components/FieldTabs.jsx";

const CustomSlot = (props) => {
  return <span {...props} />;
};

export const GridInternal = {
  fields: {
    numColumns: {
      type: "number",
      label: "Number of columns",
      min: 1,
      max: 12,
    },
    gap: {
      label: "Gap",
      type: "number",
      min: 0,
    },
    items: {
      type: "slot",
      disallow: [
        "Hero",
        "Stats",
        "Logos",
        "FeatureGrid",
        "CTA",
        "FAQ",
        "Steps",
        "FeatureSplit",
        "Bento",
      ],
    },
  },

  renderFields: ({ fields }) => (
    <FieldTabs appearance={[fields.numColumns, fields.gap, fields.layout]} />
  ),

  defaultProps: {
    numColumns: 4,
    gap: 24,
    items: [],
  },

  render: ({ gap, numColumns, items: Items }) => {
    return (
      <Section>
        <Items
          as={CustomSlot}
          className="flex w-auto flex-col md:grid"
          style={{
            gap,
            gridTemplateColumns: `repeat(${numColumns}, minmax(0, 1fr))`,
          }}
        />
      </Section>
    );
  },
};

export const Grid = withLayout(GridInternal);

export default Grid;
