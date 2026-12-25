import React from "react";

import { withLayout } from "../components/Layout.jsx";
import { Icon, iconField } from "../components/Icon.jsx";
import { FieldTabs } from "../components/FieldTabs.jsx";

const CardInner = {
  fields: {
    title: {
      type: "text",
      label: "Title",
      contentEditable: true,
      placeholder: "Enter a title",
    },

    description: {
      type: "textarea",
      label: "Description",
      contentEditable: true,
      placeholder: "Enter a description",
    },

    icon: iconField,

    mode: {
      type: "radio",
      label: "Mode",
      options: [
        { label: "Card", value: "card" },
        { label: "Flat", value: "flat" },
      ],
    },
  },

  renderFields: ({ fields }) => (
    <FieldTabs
      content={[fields.title, fields.description, fields.icon]}
      appearance={[fields.mode, fields.layout]}
    />
  ),

  defaultProps: {
    title: "",
    description: "",
    icon: "feather",
    mode: "flat",
  },

  resolveFields: (_, { fields, parent }) => ({
    ...fields,
    mode: parent?.type === "FeatureGrid" ? undefined : fields.mode,
  }),

  resolveData: (data, { parent }) => {
    const gridMode =
      parent?.type === "FeatureGrid" ? parent.props.cardMode : undefined;

    const newProps = { ...data.props };

    if (gridMode) {
      newProps.mode = gridMode;
    }

    return {
      ...data,
      props: newProps,
    };
  },

  render: ({ title, icon, description, mode = "flat" }) => {
    const isCard = mode === "card";
    const isFlat = mode === "flat";

    return (
      <div
        className={`
          h-full max-w-full
          ${
            isCard
              ? `
            rounded-[var(--site-radius-l)]
            border border-[var(--site-color-border)]
            bg-[var(--site-color-surface)]
            text-[var(--site-color-text)]
            transition-all duration-200
            hover:border-current/25
            hover:shadow-[var(--site-shadow-l)]
            motion-safe:hover:-translate-y-1
          `
              : ""
          }
        `}
        style={
          isCard
            ? {
                "--site-color-accent": "var(--site-page-accent)",
                "--site-color-accent-hover": "var(--site-page-accent-hover)",
                "--site-color-on-accent": "var(--site-page-on-accent)",
              }
            : undefined
        }
      >
        <div
          className={`
            flex h-full flex-col gap-[var(--site-space-2)]
            ${isCard ? "p-[var(--site-space-6)]" : ""}
            ${isFlat ? "items-center text-center" : "items-start"}
          `}
        >
          <div
            className="
              mb-[var(--site-space-4)]
              flex h-12 w-12 shrink-0
              items-center justify-center
              rounded-[var(--site-radius-m)]
              bg-[var(--site-color-accent)]
              text-[var(--site-color-on-accent)]
            "
          >
            <Icon name={icon} />
          </div>

          <div className="text-xl font-bold leading-[1.3] tracking-[-0.02em]">
            {title}
          </div>

          <div
            className="
              text-[length:var(--site-text-body)]
              leading-[1.6]
              text-current/70
            "
          >
            {description}
          </div>
        </div>
      </div>
    );
  },
};

export const Card = withLayout(CardInner);

export default Card;
