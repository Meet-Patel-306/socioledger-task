import React from "react";
import { Section } from "../components/Section.jsx";
import { withLayout } from "../components/Layout.jsx";
import { FieldTabs } from "../components/FieldTabs.jsx";

const sizeOptions = [
  { value: "xxxl", label: "XXXL" },
  { value: "xxl", label: "XXL" },
  { value: "xl", label: "XL" },
  { value: "l", label: "L" },
  { value: "m", label: "M" },
  { value: "s", label: "S" },
  { value: "xs", label: "XS" },
];

const levelOptions = [
  { label: "", value: "" },
  { label: "1", value: "1" },
  { label: "2", value: "2" },
  { label: "3", value: "3" },
  { label: "4", value: "4" },
  { label: "5", value: "5" },
  { label: "6", value: "6" },
];

const sizeClasses = {
  xxxl: "text-[length:var(--site-heading-1)] tracking-[-0.025em] leading-[1.08]",
  xxl: "text-[length:var(--site-heading-2)] tracking-[-0.025em]",
  xl: "text-[clamp(24px,2.6vw,32px)]",
  l: "text-[length:var(--site-heading-3)]",
  m: "text-[20px]",
  s: "text-[18px]",
  xs: "text-[length:var(--site-text-body)]",
};

const HeadingInternal = {
  fields: {
    text: {
      type: "textarea",
      label: "Text",
      contentEditable: true,
    },
    size: {
      type: "select",
      label: "Size",
      options: sizeOptions,
    },
    level: {
      type: "select",
      label: "Level",
      options: levelOptions,
    },
    align: {
      type: "radio",
      label: "Align",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
    },
  },

  renderFields: ({ fields }) => (
    <FieldTabs
      content={[fields.text, fields.level]}
      appearance={[fields.size, fields.align, fields.layout]}
    />
  ),

  defaultProps: {
    align: "left",
    text: "Heading",
    size: "m",
    layout: {
      padding: "8px",
    },
  },

  render: ({ align, text, size, level }) => {
    const Tag = level ? `h${level}` : "span";

    return (
      <Section>
        <Tag
          className={`block m-0 font-bold tracking-[-0.02em] leading-[1.15] [text-wrap:balance] ${sizeClasses[size] || sizeClasses.m}`}
          style={{ textAlign: align }}
        >
          {text}
        </Tag>
      </Section>
    );
  },
};

export const Heading = withLayout(HeadingInternal);

export default Heading;
