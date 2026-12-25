import React from "react";

import {
  Section,
  sectionBackdropField,
  sectionBackgroundField,
} from "../components/Section.jsx";

import {
  SectionHeader,
  sectionHeaderFields,
} from "../components/SectionHeader.jsx";

import { Icon, iconField } from "../components/Icon.jsx";
import { FieldTabs } from "../components/FieldTabs.jsx";
import { verticalPaddingField } from "../components/Layout.jsx";

export const FeatureSplit = {
  label: "Feature Split",

  fields: {
    background: sectionBackgroundField,

    mediaPosition: {
      type: "radio",
      label: "Image position",
      options: [
        { label: "Right", value: "right" },
        { label: "Left", value: "left" },
      ],
    },

    ...sectionHeaderFields,

    features: {
      type: "array",
      label: "Features",
      max: 4,
      getItemSummary: (item) => item.title || "Feature",
      defaultItemProps: {
        icon: "sparkles",
        title: "Feature",
        description: "Description",
      },
      arrayFields: {
        icon: iconField,
        title: {
          type: "text",
          label: "Title",
          contentEditable: true,
        },
        description: {
          type: "textarea",
          label: "Description",
          contentEditable: true,
        },
      },
    },

    image: {
      type: "object",
      label: "Image",
      objectFields: {
        src: { type: "text", label: "URL" },
        alt: { type: "text", label: "Alt text" },
      },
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
        fields.features,
        fields.image,
      ]}
      appearance={[fields.mediaPosition]}
      backgroundGroup={[fields.background, fields.backdrop]}
      layoutGroup={[fields.padding]}
    />
  ),

  defaultProps: {
    background: "default",
    backdrop: "none",
    padding: "160px",
    mediaPosition: "right",
    title: "Designed around you",
    description: "A closer look at what makes it different.",
    features: [
      {
        icon: "sparkles",
        title: "Thoughtful details",
        description: "Every part is designed with care, so it simply works.",
      },
      {
        icon: "shield-check",
        title: "Built to last",
        description: "Consistent quality you can count on, every time.",
      },
      {
        icon: "heart",
        title: "Loved by customers",
        description: "People come back to it again and again.",
      },
    ],
    image: {
      src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
      alt: "Bright modern interior",
    },
  },

  render: ({
    background = "default",
    backdrop = "none",
    mediaPosition = "right",
    eyebrow,
    title,
    description,
    buttons,
    features = [],
    image,
    padding,
  }) => {
    const hasImage = Boolean(image?.src);

    return (
      <Section
        background={background}
        backdrop={backdrop}
        spaced
        padding={padding}
      >
        <div
          className={`
            grid grid-cols-1 items-center gap-12
            lg:grid-cols-2 lg:gap-x-20
            ${!hasImage ? "mx-auto max-w-3xl" : ""}
          `}
        >
          <div
            className={`
              flex flex-col gap-10
              ${hasImage && mediaPosition === "left" ? "lg:col-start-2" : ""}
            `}
          >
            <SectionHeader
              eyebrow={eyebrow}
              title={title}
              description={description}
              buttons={buttons}
            />

            {features.length > 0 && (
              <ul className="m-0 list-none border-b border-current/15 p-0">
                {features.map((feature, index) => (
                  <li
                    key={index}
                    className="
                      flex gap-[var(--site-space-4)]
                      border-t border-current/15
                      py-[var(--site-space-5)]
                    "
                  >
                    {feature.icon && (
                      <span
                        className="
                          flex h-9 w-9 shrink-0
                          items-center justify-center
                          rounded-[var(--site-radius-s)]
                          bg-[var(--site-color-accent)]
                          text-[var(--site-color-on-accent)]
                        "
                      >
                        <Icon name={feature.icon} size={20} />
                      </span>
                    )}

                    <div>
                      <h3
                        className="
                          m-0 text-xl font-bold
                          leading-[1.3] tracking-[-0.02em]
                        "
                      >
                        {feature.title}
                      </h3>

                      <p
                        className="
                          mt-[var(--site-space-1)] mb-0
                          text-[length:var(--site-text-body)]
                          leading-[1.6] text-current/70
                          [text-wrap:pretty]
                        "
                      >
                        {feature.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {hasImage && (
            <img
              className={`
                block aspect-[4/3] w-full
                rounded-[var(--site-radius-l)]
                object-cover
                lg:aspect-square
                ${mediaPosition === "left" ? "lg:col-start-1 lg:row-start-1" : ""}
              `}
              src={image.src}
              alt={image.alt ?? ""}
            />
          )}
        </div>
      </Section>
    );
  },
};

export default FeatureSplit;
