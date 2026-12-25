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

import FAQItem from "./faq-item.jsx";

import { FieldTabs } from "../components/FieldTabs.jsx";
import { verticalPaddingField } from "../components/Layout.jsx";

export const FAQ = {
  fields: {
    background: sectionBackgroundField,

    ...sectionHeaderFields,

    items: {
      type: "array",
      label: "Items",
      min: 2,
      max: 10,
      getItemSummary: (item) => item.question || "Question",
      defaultItemProps: {
        question: "Question",
        answer: "Answer",
      },
      arrayFields: {
        question: {
          type: "text",
          label: "Question",
          contentEditable: true,
        },
        answer: {
          type: "textarea",
          label: "Answer",
          contentEditable: true,
        },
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
        fields.items,
      ]}
      backgroundGroup={[fields.background, fields.backdrop]}
      layoutGroup={[fields.padding]}
    />
  ),

  defaultProps: {
    background: "default",
    backdrop: "none",
    padding: "160px",
    title: "Frequently asked questions",
    description:
      "Can't find what you're looking for? Get in touch and we'll help.",
    items: [
      {
        question: "How do I get started?",
        answer:
          "Get in touch and we'll walk you through the first steps. Most people are up and running the same day.",
      },
      {
        question: "How much does it cost?",
        answer:
          "It depends on what you need. Contact us for a quote, or see the pricing page for our standard options.",
      },
      {
        question: "How long does it take?",
        answer:
          "Most requests are handled within a few days. We'll give you a clear timeline before we begin.",
      },
      {
        question: "Can I make changes later?",
        answer:
          "Yes. You can change or cancel your request at any time before we start.",
      },
    ],
  },

  render: ({
    background = "default",
    backdrop = "none",
    eyebrow,
    title,
    description,
    buttons,
    items = [],
    padding,
  }) => {
    const hasHeader = eyebrow || title || description || buttons?.length;

    return (
      <Section
        background={background}
        backdrop={backdrop}
        spaced
        padding={padding}
      >
        <div
          className="
            grid grid-cols-1 gap-10
            lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]
            lg:items-start lg:gap-x-16
          "
        >
          {hasHeader && (
            <SectionHeader
              eyebrow={eyebrow}
              title={title}
              description={description}
              buttons={buttons}
            />
          )}

          <div
            className={`
              w-full
              ${!hasHeader ? "mx-auto max-w-3xl lg:col-span-2" : ""}
            `}
          >
            {items.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                answer={item.answer}
              />
            ))}
          </div>
        </div>
      </Section>
    );
  },
};

export default FAQ;
