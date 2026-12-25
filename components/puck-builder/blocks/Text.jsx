import React from "react";
import { ALargeSmall, AlignLeft } from "lucide-react";

import { Section } from "../components/Section.jsx";
import { withLayout } from "../components/Layout.jsx";
import { FieldTabs } from "../components/FieldTabs.jsx";

const TextInner = {
  fields: {
    text: {
      type: "textarea",
      label: "Text",
      contentEditable: true,
    },
    size: {
      type: "select",
      label: "Size",
      labelIcon: <ALargeSmall size={16} />,
      options: [
        { label: "S", value: "s" },
        { label: "M", value: "m" },
      ],
    },
    align: {
      type: "radio",
      label: "Align",
      labelIcon: <AlignLeft size={16} />,
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
    },
    color: {
      type: "radio",
      label: "Color",
      options: [
        { label: "Default", value: "default" },
        { label: "Muted", value: "muted" },
      ],
    },
    maxWidth: {
      type: "text",
      label: "Max width",
    },
  },

  renderFields: ({ fields }) => (
    <FieldTabs
      content={[fields.text]}
      appearance={[
        fields.size,
        fields.align,
        fields.color,
        fields.maxWidth,
        fields.layout,
      ]}
    />
  ),

  defaultProps: {
    align: "left",
    text: "Text",
    size: "m",
    color: "default",
  },

  render: ({
    align = "left",
    color = "default",
    text,
    size = "m",
    maxWidth,
  }) => {
    return (
      <Section maxWidth={maxWidth}>
        <span
          className="flex w-full p-0 [line-height:1.5]"
          style={{
            color:
              color === "default" ? "inherit" : "var(--site-color-text-muted)",
            textAlign: align,
            fontSize: size === "m" ? "20px" : "16px",
            maxWidth: maxWidth || undefined,
            justifyContent:
              align === "center"
                ? "center"
                : align === "right"
                  ? "flex-end"
                  : "flex-start",
          }}
        >
          {text}
        </span>
      </Section>
    );
  },
};

export const Text = withLayout(TextInner);

export default Text;
