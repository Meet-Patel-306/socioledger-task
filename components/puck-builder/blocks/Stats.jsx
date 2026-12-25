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

export const Stats = {
  fields: {
    layout: {
      type: "select",
      label: "Style",
      options: [
        { label: "Row", value: "row" },
        { label: "Split", value: "split" },
        { label: "Bento", value: "bento" },
        { label: "Glass", value: "glass" },
      ],
    },
    background: sectionBackgroundField,
    ...sectionHeaderFields,
    items: {
      type: "array",
      label: "Items",
      min: 2,
      max: 4,
      getItemSummary: (item) =>
        item.value && item.label ? (
          <>
            {item.label} ({item.value})
          </>
        ) : (
          "Statistic"
        ),
      defaultItemProps: {
        label: "Stat",
        value: "1,000",
      },
      arrayFields: {
        value: {
          type: "text",
          label: "Value",
          contentEditable: true,
        },
        label: {
          type: "text",
          label: "Label",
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
        fields.items,
        fields.image,
      ]}
      appearance={[fields.layout]}
      backgroundGroup={[fields.background, fields.backdrop]}
      layoutGroup={[fields.padding]}
    />
  ),

  defaultProps: {
    layout: "row",
    background: "default",
    backdrop: "none",
    padding: "160px",
    title: "By the numbers",
    items: [
      { value: "20M+", label: "Users reached" },
      { value: "$1.5M", label: "Cost savings" },
      { value: "99.9%", label: "Uptime" },
    ],
  },

  resolveFields: async (data, { fields }) => ({
    ...fields,
    background: data.props.layout === "glass" ? undefined : fields.background,
    backdrop: data.props.layout === "glass" ? undefined : fields.backdrop,
    image:
      data.props.layout === "bento" || data.props.layout === "glass"
        ? fields.image
        : undefined,
  }),

  render: ({
    layout = "row",
    background = "default",
    backdrop = "none",
    eyebrow,
    title,
    description,
    buttons,
    items = [],
    image,
    padding,
  }) => {
    const hasHeader = eyebrow || title || description || buttons?.length;
    const hasImage = !!image?.src && (layout === "bento" || layout === "glass");

    const isGlass = layout === "glass";
    const isRow = layout === "row";
    const isBento = layout === "bento";

    const sectionClasses = [
      "relative",
      layout === "glass" && hasImage
        ? "isolate overflow-hidden text-white"
        : "",
    ]
      .filter(Boolean)
      .join(" ");

    const innerClasses = [
      "flex flex-col gap-16",
      layout === "split" ? "lg:grid lg:grid-cols-2 lg:items-start" : "",
    ]
      .filter(Boolean)
      .join(" ");

    const itemsClasses = {
      row: "grid grid-cols-2 gap-x-[var(--site-space-5)] gap-y-10 text-center md:flex md:flex-wrap md:justify-evenly md:gap-12",
      split: "grid grid-cols-2 gap-x-[var(--site-space-5)]",
      bento:
        "grid gap-[var(--site-space-4)] md:auto-rows-[minmax(160px,auto)] md:grid-cols-[2fr_1fr]",
      glass:
        "grid grid-cols-2 gap-[var(--site-space-4)] md:grid-flow-col md:auto-cols-fr md:grid-cols-none",
    };

    const itemClasses = {
      row: "text-center",
      split:
        "flex flex-col-reverse gap-[var(--site-space-2)] border-t border-[color-mix(in_srgb,currentColor_15%,transparent)] py-[var(--site-space-5)]",
      bento:
        "relative isolate flex flex-col justify-end overflow-hidden rounded-[var(--site-radius-l)] border border-[var(--site-color-border)] bg-[var(--site-color-surface)] p-[var(--site-space-5)]",
      glass:
        "rounded-[var(--site-radius-l)] border-[0.25px] border-[color-mix(in_srgb,currentColor_20%,transparent)] bg-[color-mix(in_srgb,currentColor_10%,transparent)] p-[var(--site-space-5)] text-center shadow-[0_4px_30px_rgb(0_0_0_/_10%),inset_0_1px_1px_0_rgb(255_255_255_/_20%)] backdrop-blur-[16px]",
    };

    const valueClasses = {
      row: "text-[clamp(48px,6.5vw,88px)]",
      split: "text-[clamp(40px,5vw,64px)]",
      bento: "text-[clamp(36px,4.5vw,56px)]",
      glass: "text-[clamp(36px,4.5vw,56px)]",
    };

    return (
      <Section
        className={sectionClasses}
        background={isGlass ? (hasImage ? "default" : "inverse") : background}
        backdrop={isGlass ? "none" : backdrop}
        spaced
        padding={padding}
      >
        {isGlass && hasImage && (
          <>
            <img
              className="absolute inset-0 -z-20 h-full w-full object-cover"
              src={image.src}
              alt={image.alt ?? ""}
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 to-black/70" />
          </>
        )}

        <div className={innerClasses}>
          {hasHeader && (
            <SectionHeader
              align={isRow || isGlass ? "center" : "start"}
              eyebrow={eyebrow}
              title={title}
              description={description}
              buttons={buttons}
            />
          )}

          <div
            className={itemsClasses[layout] || itemsClasses.row}
            style={{
              "--stats-featured-rows": items.length - 1,
            }}
          >
            {items.map((item, i) => {
              const isFeatured = isBento && i === 0;

              const currentItemClasses = [
                itemClasses[layout] || itemClasses.row,
                isBento && isFeatured
                  ? "min-h-[280px] border-transparent bg-[var(--site-color-accent)] text-[var(--site-color-on-accent)] md:row-span-[var(--stats-featured-rows)]"
                  : "",
                isBento && !isFeatured ? "text-[var(--site-color-text)]" : "",
                isBento && isFeatured && hasImage ? "bg-black text-white" : "",
                isGlass ? "relative" : "",
              ]
                .filter(Boolean)
                .join(" ");

              const currentValueClasses = [
                "relative z-0 font-extrabold leading-none tracking-[-0.045em]",
                valueClasses[layout] || valueClasses.row,
                isRow ? "md:whitespace-nowrap" : "",
                isBento && isFeatured ? "text-[clamp(64px,9vw,128px)]" : "",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <div key={i} className={currentItemClasses}>
                  {isBento && isFeatured && hasImage && (
                    <>
                      <img
                        className="absolute inset-0 -z-20 h-full w-full object-cover"
                        src={image.src}
                        alt={image.alt ?? ""}
                      />
                      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 to-transparent" />
                    </>
                  )}

                  <div className={currentValueClasses}>{item.value}</div>

                  <div
                    className={[
                      "relative z-0 mt-[var(--site-space-2)] text-[length:var(--site-text-body)] font-medium",
                      "text-[color-mix(in_srgb,currentColor_70%,transparent)]",
                      layout === "split" ? "mt-0" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>
    );
  },
};

export default Stats;
