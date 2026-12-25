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

export const CTA = {
  fields: {
    layout: {
      type: "radio",
      label: "Style",
      options: [
        { label: "Centered", value: "centered" },
        { label: "Panel", value: "panel" },
      ],
    },

    background: {
      ...sectionBackgroundField,
    },

    ...sectionHeaderFields,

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
      appearance={[fields.layout]}
      backgroundGroup={[fields.background, fields.backdrop]}
      layoutGroup={[fields.padding]}
    />
  ),

  defaultProps: {
    layout: "centered",
    background: "default",
    backdrop: "none",
    padding: "160px",
    title: "Ready to get started?",
    description: "Take the next step today. It only takes a few minutes.",
    buttons: [
      { label: "Get started", href: "#", variant: "primary" },
      { label: "Contact us", href: "#", variant: "secondary" },
    ],
  },

  resolveFields: async (data, { fields }) => ({
    ...fields,
    background: data.props.layout === "panel" ? undefined : fields.background,
    backdrop: data.props.layout === "panel" ? undefined : fields.backdrop,
  }),

  render: ({
    layout = "centered",
    background = "default",
    backdrop = "none",
    eyebrow,
    title,
    description,
    buttons = [],
    padding,
  }) => {
    const isPanel = layout === "panel";

    return (
      <Section
        background={isPanel ? "default" : background}
        backdrop={isPanel ? "none" : backdrop}
        spaced
        padding={padding}
      >
        {isPanel ? (
          <div
            className="
              grid grid-cols-1 gap-4
              rounded-[var(--site-radius-l)]
              bg-[var(--site-color-background-inverse)]
              p-[clamp(32px,6vw,64px)]
              text-[var(--site-color-text-inverse)]
              lg:grid-cols-[3fr_2fr]
              lg:grid-rows-[auto_auto]
              lg:gap-x-16
            "
          >
            <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
              <SectionHeader eyebrow={eyebrow} title={title} />
            </div>

            {description && (
              <div
                className="
                  max-w-[32rem]
                  text-[length:var(--site-text-lead)]
                  leading-[1.6]
                  text-current/70
                  [text-wrap:pretty]
                  lg:col-start-2
                  lg:row-span-2
                  lg:row-start-1
                  lg:self-center
                "
              >
                {description}
              </div>
            )}

            {buttons.length > 0 && (
              <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
                <SectionHeaderActions buttons={buttons} />
              </div>
            )}
          </div>
        ) : (
          <SectionHeader
            align="center"
            eyebrow={eyebrow}
            title={title}
            description={description}
            buttons={buttons}
          />
        )}
      </Section>
    );
  },
};

export default CTA;
