/* eslint-disable @next/next/no-img-element */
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
import { FieldTabs } from "../components/FieldTabs.jsx";
import { verticalPaddingField } from "../components/Layout.jsx";

const formatNumber = (n) => String(n).padStart(2, "0");

export const Steps = {
  fields: {
    background: sectionBackgroundField,
    ...sectionHeaderFields,
    steps: {
      type: "array",
      label: "Steps",
      min: 2,
      max: 6,
      getItemSummary: (item, i = 0) => item.title || `Step ${i + 1}`,
      defaultItemProps: {
        title: "Step",
        description: "Description",
      },
      arrayFields: {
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
        image: {
          type: "object",
          label: "Image",
          objectFields: {
            src: { type: "text", label: "URL" },
            alt: { type: "text", label: "Alt text" },
          },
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
        fields.steps,
      ]}
      backgroundGroup={[fields.background, fields.backdrop]}
      layoutGroup={[fields.padding]}
    />
  ),

  defaultProps: {
    background: "default",
    backdrop: "none",
    padding: "160px",
    title: "How it works",
    steps: [
      {
        title: "Pick a date",
        description: "Choose the day and time that suit you best.",
      },
      {
        title: "Book online",
        description: "Reserve in a few clicks and get a confirmation by email.",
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
    steps = [],
    padding,
  }) => {
    const hasHeader = eyebrow || title || description || buttons?.length;
    const total = formatNumber(steps.length);

    return (
      <Section
        className={
          background === "inverse"
            ? "[&_.steps-step]:bg-[color-mix(in_srgb,var(--site-color-text-inverse)_6%,var(--site-color-background-inverse))] [&_.steps-step]:border-[color-mix(in_srgb,currentColor_12%,transparent)]"
            : ""
        }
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
              buttons={buttons}
            />
          )}

          <ol className="m-0 grid list-none gap-[var(--site-space-5)] p-0">
            {steps.map((step, i) => {
              const number = formatNumber(i + 1);

              return (
                <li
                  key={i}
                  style={{ "--step-index": i }}
                  className="
                    steps-step
                    grid
                    gap-[var(--site-space-5)]
                    overflow-hidden
                    rounded-[var(--site-radius-l)]
                    border
                    border-[var(--site-color-border)]
                    bg-[var(--site-color-surface)]
                    p-[clamp(24px,4vw,48px)]
                    shadow-[var(--site-shadow)]
                    lg:min-h-[240px]
                    lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]
                    lg:has-[.steps-number]:grid-cols-1
                    min-[1024px]:min-h-[240px]
                    [@media(min-width:1024px)_and_(min-height:800px)]:sticky
                    [@media(min-width:1024px)_and_(min-height:800px)]:top-[calc(96px+var(--step-index)*24px)]
                  "
                >
                  <div className="flex max-w-[32rem] flex-col justify-center gap-[var(--site-space-3)] self-center">
                    <span
                      aria-hidden
                      className="
                        mb-[var(--site-space-1)]
                        text-[length:var(--site-text-caption)]
                        font-semibold
                        uppercase
                        tracking-[0.08em]
                        text-[color-mix(in_srgb,currentColor_65%,transparent)]
                      "
                    >
                      {number} / {total}
                    </span>

                    <h3
                      className="
                        m-0
                        text-[clamp(28px,3vw,40px)]
                        font-extrabold
                        leading-[1.1]
                        tracking-[-0.035em]
                        [text-wrap:balance]
                      "
                    >
                      {step.title}
                    </h3>

                    <p
                      className="
                        m-0
                        text-[length:var(--site-text-lead)]
                        leading-[1.6]
                        text-[color-mix(in_srgb,currentColor_70%,transparent)]
                        [text-wrap:pretty]
                      "
                    >
                      {step.description}
                    </p>
                  </div>

                  {step.image?.src ? (
                    <img
                      className="
                        block
                        aspect-[16/10]
                        w-full
                        rounded-[var(--site-radius-m)]
                        object-cover
                      "
                      src={step.image.src}
                      alt={step.image.alt ?? ""}
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="
                        steps-number
                        hidden
                        self-end
                        justify-self-end
                        text-[clamp(96px,14vw,200px)]
                        font-extrabold
                        leading-[0.8]
                        tracking-[-0.06em]
                        text-[color-mix(in_srgb,currentColor_10%,transparent)]
                        lg:block
                      "
                    >
                      {number}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </Section>
    );
  },
};

export default Steps;
