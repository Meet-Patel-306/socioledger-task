/* eslint-disable @next/next/no-img-element */

import React from "react";

import {
  Section,
  sectionBackdropField,
  sectionBackgroundField,
} from "../components/Section";

import {
  SectionHeader,
  sectionHeaderFields,
} from "../components/SectionHeader";

import { Icon, iconField } from "../components/Icon";
import { FieldTabs } from "../components/FieldTabs";
import { verticalPaddingField } from "../components/Layout";

/**
 * Bento block configuration.
 */
export const Bento = {
  fields: {
    background: sectionBackgroundField,

    ...sectionHeaderFields,

    tiles: {
      type: "array",
      label: "Tiles",
      min: 3,
      max: 5,

      getItemSummary: (item, i = 0) => item.title || `Tile ${i + 1}`,

      defaultItemProps: {
        title: "Tile",
        description: "Description",
        icon: "sparkles",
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

        icon: {
          ...iconField,
        },

        image: {
          type: "object",
          label: "Image",

          objectFields: {
            src: {
              type: "text",
              label: "URL",
            },
            alt: {
              type: "text",
              label: "Alt text",
            },
          },
        },
      },
    },

    backdrop: sectionBackdropField,
    padding: verticalPaddingField,
  },

  /**
   * Puck editor fields.
   */
  renderFields: ({ fields }) => (
    <FieldTabs
      content={[
        fields.eyebrow,
        fields.title,
        fields.description,
        fields.buttons,
        fields.tiles,
      ]}
      backgroundGroup={[fields.background, fields.backdrop]}
      layoutGroup={[fields.padding]}
    />
  ),

  /**
   * Default block properties.
   */
  defaultProps: {
    background: "default",
    backdrop: "none",
    padding: "160px",

    title: "Take a closer look",
    description: "The highlights, at a glance.",

    tiles: [
      {
        title: "Made for the moment",
        description: "Everything comes together in one place.",
        image: {
          src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80",
          alt: "Sunrise over a mountain valley",
        },
      },
      {
        title: "Thoughtful design",
        description: "Every detail is considered.",
        icon: "sparkles",
      },
      {
        title: "Made to enjoy",
        description: "Simple from the very first moment.",
        icon: "heart",
      },
      {
        title: "Built to last",
        description: "Quality you can count on.",
        icon: "shield-check",
      },
      {
        title: "Worth the trip",
        description: "Views you'll want to come back to.",
        image: {
          src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
          alt: "Green hills under a cloudy sky",
        },
      },
    ],
  },

  /**
   * Render Bento block.
   */
  render: ({
    background = "default",
    backdrop = "none",
    eyebrow,
    title,
    description,
    buttons,
    tiles = [],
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
        <div className="flex flex-col gap-10 md:gap-14">
          {/* Section header */}
          {hasHeader && (
            <SectionHeader
              align="center"
              eyebrow={eyebrow}
              title={title}
              description={description}
              buttons={buttons}
            />
          )}

          {/* Bento grid */}
          <ul
            className="
              m-0 grid list-none grid-cols-1 gap-4 p-0
              md:grid-cols-2
              lg:auto-rows-[minmax(280px,auto)]
              lg:grid-cols-4
            "
          >
            {tiles.map((tile, index) => {
              const hasImage = Boolean(tile.image?.src);
              const isFirst = index === 0;

              const isThreeTiles = tiles.length === 3;
              const isFourTiles = tiles.length === 4;

              const gridPosition = isFirst
                ? "md:col-span-2 lg:row-span-2"
                : isThreeTiles
                  ? "md:col-span-2"
                  : isFourTiles && index === 3
                    ? "md:col-span-2"
                    : "";

              return (
                <li
                  key={index}
                  className={`
                    group relative isolate flex min-h-[220px]
                    flex-col overflow-hidden
                    rounded-[var(--site-radius-l)]
                    border border-[var(--site-color-border)]
                    p-6
                    transition-shadow duration-300
                    hover:shadow-lg
                    md:min-h-[280px]
                    md:p-7
                    lg:p-8
                    ${gridPosition}

                    ${
                      hasImage
                        ? "border-transparent bg-black text-white"
                        : `
                          bg-[var(--site-color-surface)]
                          text-[var(--site-color-text)]
                          [--site-color-accent:var(--site-page-accent)]
                          [--site-color-accent-hover:var(--site-page-accent-hover)]
                          [--site-color-on-accent:var(--site-page-on-accent)]
                        `
                    }
                  `}
                >
                  {/* Background image */}
                  {hasImage && (
                    <>
                      <img
                        src={tile.image.src}
                        alt={tile.image.alt || ""}
                        loading="lazy"
                        className="
                          absolute inset-0 -z-20
                          h-full w-full object-cover
                          transition-transform duration-700
                          ease-out motion-reduce:transition-none
                          motion-safe:group-hover:scale-105
                        "
                      />

                      {/* Dark gradient overlay */}
                      <div
                        aria-hidden="true"
                        className="
                          absolute inset-0 -z-10
                          bg-gradient-to-t
                          from-black/80
                          via-black/25
                          to-transparent
                        "
                      />
                    </>
                  )}

                  {/* Icon */}
                  {!hasImage && tile.icon && (
                    <span
                      className="
                        flex h-12 w-12 shrink-0
                        items-center justify-center
                        self-start
                        rounded-[var(--site-radius-m)]
                        bg-[var(--site-color-accent)]
                        text-[var(--site-color-on-accent)]
                      "
                    >
                      <Icon name={tile.icon} size={22} />
                    </span>
                  )}

                  {/* Tile content */}
                  <div className="mt-auto pt-8">
                    <h3
                      className={`
                        m-0
                        text-[length:var(--site-heading-3)]
                        font-bold leading-[1.2]
                        tracking-[-0.025em]
                        [text-wrap:balance]
                        ${
                          isFirst && hasImage
                            ? "text-[length:clamp(32px,3.4vw,44px)] font-extrabold tracking-[-0.035em]"
                            : ""
                        }
                      `}
                    >
                      {tile.title}
                    </h3>

                    <p
                      className={`
                        mt-2 mb-0
                        text-[length:var(--site-text-body)]
                        leading-[1.6]
                        ${hasImage ? "text-white/80" : "text-current/70"}
                        [text-wrap:pretty]
                      `}
                    >
                      {tile.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
    );
  },
};

export default Bento;
