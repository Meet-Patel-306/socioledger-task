import React from "react";
import { withLayout } from "../components/Layout.jsx";
import { Section } from "../components/Section.jsx";
import { FieldTabs } from "../components/FieldTabs.jsx";

const RichTextInner = {
  fields: {
    richtext: {
      type: "richtext",
      label: "Rich text",
    },
  },

  renderFields: ({ fields }) => (
    <FieldTabs content={[fields.richtext]} appearance={[fields.layout]} />
  ),

  render: ({ richtext }) => {
    return (
      <Section
        className="
          [&_.rich-text_h1]:my-[1.5em_0_0.5em]
          [&_.rich-text_h1]:text-[length:var(--site-heading-2)]
          [&_.rich-text_h2]:my-[1.5em_0_0.5em]
          [&_.rich-text_h2]:text-[clamp(24px,2.6vw,32px)]
          [&_.rich-text_h3]:my-[1.5em_0_0.5em]
          [&_.rich-text_h3]:text-[length:var(--site-heading-3)]
          [&_.rich-text_h1]:font-bold
          [&_.rich-text_h2]:font-bold
          [&_.rich-text_h3]:font-bold
          [&_.rich-text_h4]:font-bold
          [&_.rich-text_h5]:font-bold
          [&_.rich-text_h6]:font-bold
          [&_.rich-text_h1]:leading-[1.2]
          [&_.rich-text_h2]:leading-[1.2]
          [&_.rich-text_h3]:leading-[1.2]
          [&_.rich-text_h4]:leading-[1.2]
          [&_.rich-text_h5]:leading-[1.2]
          [&_.rich-text_h6]:leading-[1.2]
          [&_.rich-text_h1]:tracking-[-0.02em]
          [&_.rich-text_h2]:tracking-[-0.02em]
          [&_.rich-text_h3]:tracking-[-0.02em]
          [&_.rich-text_h4]:tracking-[-0.02em]
          [&_.rich-text_h5]:tracking-[-0.02em]
          [&_.rich-text_h6]:tracking-[-0.02em]
          [&_.rich-text_p]:mb-[1em]
          [&_.rich-text_p]:leading-[1.7]
          [&_.rich-text_ul]:mb-[1em]
          [&_.rich-text_ul]:leading-[1.7]
          [&_.rich-text_ol]:mb-[1em]
          [&_.rich-text_ol]:leading-[1.7]
          [&_.rich-text_a]:text-inherit
          [&_.rich-text_a]:[text-underline-offset:3px]
          [&_.rich-text_blockquote]:my-[1.5em]
          [&_.rich-text_blockquote]:border-l-[3px]
          [&_.rich-text_blockquote]:border-[var(--site-color-border)]
          [&_.rich-text_blockquote]:pl-[var(--site-space-4)]
          [&_.rich-text_blockquote]:text-[var(--site-color-text-muted)]
          [&_.rich-text_code]:rounded-[var(--site-radius-s)]
          [&_.rich-text_code]:bg-[var(--site-color-background-subtle)]
          [&_.rich-text_code]:px-[var(--site-space-1)]
          [&_.rich-text_code]:py-[2px]
          [&_.rich-text_code]:font-[var(--site-font-mono)]
          [&_.rich-text_code]:text-[0.9em]
        "
      >
        {richtext}
      </Section>
    );
  },

  defaultProps: {
    richtext: "<h2>Heading</h2><p>Body</p>",
  },
};

export const RichText = withLayout(RichTextInner);

export default RichText;
