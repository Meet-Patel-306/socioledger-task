import React from "react";

import {
  Section,
  sectionBackdropField,
  sectionBackgroundField,
} from "../components/Section.jsx";

import {
  SectionHeader,
  SectionHeaderActions,
  sectionHeaderFields,
} from "../components/SectionHeader.jsx";

import { FieldTabs } from "../components/FieldTabs.jsx";
import { verticalPaddingField } from "../components/Layout.jsx";

export const FeatureGrid = {
  label: "Feature Grid",

  fields: {
    background: sectionBackgroundField,

    ...sectionHeaderFields,

    columns: {
      type: "number",
      label: "Columns",
      min: 2,
      max: 4,
    },

    cardMode: {
      type: "radio",
      label: "Card style",
      options: [
        { label: "Card", value: "card" },
        { label: "Flat", value: "flat" },
      ],
    },

    cards: {
      type: "slot",
      allow: ["Card"],
    },

    backdrop: sectionBackdropField,
    padding: verticalPaddingField,
  },

  renderFields: ({ fields }) => (
    <FieldTabs
      content={[
        fields.eyebrow,
        fields.title,
        fields.description,
        fields.buttons,
      ]}
      appearance={[fields.columns, fields.cardMode]}
      backgroundGroup={[fields.background, fields.backdrop]}
      layoutGroup={[fields.padding]}
    />
  ),

  defaultProps: {
    background: "default",
    backdrop: "none",
    padding: "160px",
    columns: 3,
    cardMode: "card",
    title: "Everything you need",
    description: "A few reasons people keep coming back.",
    cards: [
      {
        type: "Card",
        props: {
          title: "Fast",
          description: "Pages load quickly on every device.",
          icon: "rocket",
          mode: "card",
        },
      },
      {
        type: "Card",
        props: {
          title: "Secure",
          description: "Your data stays protected and private.",
          icon: "shield-check",
          mode: "card",
        },
      },
      {
        type: "Card",
        props: {
          title: "Delightful",
          description: "Details that make every visit feel easy.",
          icon: "sparkles",
          mode: "card",
        },
      },
    ],
  },

  resolveData: (data) => {
    return {
      ...data,
      props: {
        ...data.props,
        cards: data.props.cards.map((card) =>
          card.type === "Card"
            ? {
                ...card,
                props: {
                  ...card.props,
                  mode: data.props.cardMode,
                },
              }
            : card,
        ),
      },
    };
  },

  render: ({
    background = "default",
    backdrop = "none",
    columns = 3,
    eyebrow,
    title,
    description,
    buttons,
    cards: Cards,
    padding,
  }) => {
    const hasHeader = eyebrow || title || description;

    return (
      <Section
        background={background}
        backdrop={backdrop}
        spaced
        padding={padding}
      >
        <div className="flex flex-col gap-14">
          {hasHeader && (
            <SectionHeader
              align="center"
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
          )}

          <Cards
            className="
              grid grid-cols-1
              gap-[var(--site-space-5)]
              md:grid-cols-2
              lg:grid-cols-[repeat(var(--feature-grid-columns),minmax(0,1fr))]
            "
            style={{
              "--feature-grid-columns": columns,
            }}
          />

          {buttons && buttons.length > 0 && (
            <div className="flex justify-center">
              <SectionHeaderActions buttons={buttons} />
            </div>
          )}
        </div>
      </Section>
    );
  },
};

export default FeatureGrid;
