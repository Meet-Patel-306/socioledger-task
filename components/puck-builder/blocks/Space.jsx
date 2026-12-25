import React from "react";
import { FieldTabs } from "../components/FieldTabs.jsx";

const spacingOptions = [
  { label: "8px", value: "8px" },
  { label: "16px", value: "16px" },
  { label: "24px", value: "24px" },
  { label: "32px", value: "32px" },
  { label: "40px", value: "40px" },
  { label: "48px", value: "48px" },
  { label: "56px", value: "56px" },
  { label: "64px", value: "64px" },
  { label: "72px", value: "72px" },
  { label: "80px", value: "80px" },
  { label: "88px", value: "88px" },
  { label: "96px", value: "96px" },
  { label: "104px", value: "104px" },
  { label: "112px", value: "112px" },
  { label: "120px", value: "120px" },
  { label: "128px", value: "128px" },
  { label: "136px", value: "136px" },
  { label: "144px", value: "144px" },
  { label: "152px", value: "152px" },
  { label: "160px", value: "160px" },
];

export const Space = {
  label: "Space",

  fields: {
    size: {
      type: "select",
      label: "Size",
      options: spacingOptions,
    },
    directions: {
      type: "checkbox",
      label: "Directions",
      options: [
        { value: "vertical", label: "Vertical" },
        { value: "horizontal", label: "Horizontal" },
      ],
    },
  },

  renderFields: ({ fields }) => (
    <FieldTabs appearance={[fields.size, fields.directions]} />
  ),

  defaultProps: {
    directions: ["vertical", "horizontal"],
    size: "24px",
  },

  inline: true,

  render: ({ directions, size, puck }) => {
    const modifier = directions?.length === 1 ? directions[0] : null;

    return (
      <div
        ref={puck.dragRef}
        className={
          modifier === "vertical"
            ? "block h-[var(--size)] w-full"
            : modifier === "horizontal"
              ? "block h-full w-[var(--size)]"
              : "block h-[var(--size)] w-[var(--size)]"
        }
        style={{ "--size": size }}
      />
    );
  },
};

export default Space;
