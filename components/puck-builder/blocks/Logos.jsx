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

// Enough logos per copy to fill a wide screen, so the loop never shows a gap
const MIN_LOGOS_PER_COPY = 8;

export const Logos = {
  fields: {
    background: sectionBackgroundField,
    ...sectionHeaderFields,
    logos: {
      type: "array",
      label: "Logos",
      min: 3,
      max: 10,
      getItemSummary: (item, i) => item.alt || `Logo #${i}`,
      defaultItemProps: {
        alt: "",
        imageUrl: "",
      },
      arrayFields: {
        alt: {
          type: "text",
          label: "Alt text",
        },
        imageUrl: {
          type: "text",
          label: "Image URL",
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
        fields.logos,
      ]}
      backgroundGroup={[fields.background, fields.backdrop]}
      layoutGroup={[fields.padding]}
    />
  ),

  defaultProps: {
    background: "default",
    backdrop: "none",
    padding: "160px",
    eyebrow: "Trusted by teams at",
    logos: [
      {
        alt: "Acme",
        imageUrl:
          "https://placehold.co/200x64/transparent/333333?text=Acme&font=montserrat",
      },
      {
        alt: "Bluepeak",
        imageUrl:
          "https://placehold.co/200x64/transparent/333333?text=Bluepeak&font=poppins",
      },
      {
        alt: "Oakline",
        imageUrl:
          "https://placehold.co/200x64/transparent/333333?text=Oakline&font=playfair-display",
      },
      {
        alt: "Brightfield",
        imageUrl:
          "https://placehold.co/200x64/transparent/333333?text=Brightfield&font=raleway",
      },
      {
        alt: "Novara",
        imageUrl:
          "https://placehold.co/200x64/transparent/333333?text=Novara&font=oswald",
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
    logos = [],
    padding,
  }) => {
    const hasHeader = eyebrow || title || description || buttons?.length;

    // Without a URL the mask has nothing to cut out and shows a solid block
    const visibleLogos = logos.filter((logo) => logo.imageUrl);

    // Repeat short lists so one copy is wide enough to fill the viewport
    const repeatsPerCopy = Math.ceil(
      MIN_LOGOS_PER_COPY / Math.max(visibleLogos.length, 1),
    );

    const logosPerCopy = repeatsPerCopy * visibleLogos.length;

    // Render the copy twice for a seamless scrolling loop
    const trackLogos = Array.from(
      { length: repeatsPerCopy * 2 },
      () => visibleLogos,
    ).flat();

    return (
      <Section
        background={background}
        backdrop={backdrop}
        spaced
        padding={padding}
      >
        <div className="flex flex-col gap-10">
          {hasHeader && (
            <SectionHeader
              align="center"
              eyebrow={eyebrow}
              title={title}
              description={description}
              buttons={buttons}
            />
          )}

          <div
            className="
              [--logos-gap:64px]
              overflow-hidden
              [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]
              hover:[&>ul]:[animation-play-state:paused]
              max-md:[--logos-gap:40px]
              max-md:[&_.logos-logo]:h-9
              max-md:[&_.logos-logo]:w-[120px]
              motion-reduce:[mask-image:none]
              motion-reduce:[&>ul]:animate-none
              motion-reduce:[&>ul]:flex-wrap
              motion-reduce:[&>ul]:justify-center
              motion-reduce:[&>ul]:w-auto
              motion-reduce:[&>ul]:[row-gap:calc(var(--logos-gap)/2)]
              motion-reduce:[&>ul>li[aria-hidden]]:hidden
            "
          >
            <ul
              className="
                flex
                w-max
                list-none
                m-0
                p-0
                animate-[logos-scroll_var(--logos-duration)_linear_infinite]
              "
              style={{
                "--logos-duration": `${logosPerCopy * 5}s`,
              }}
            >
              {trackLogos.map((logo, i) => {
                // Check if this logo is a repeat for the animation
                const isRepeat = i >= visibleLogos.length;

                return (
                  <li
                    key={i}
                    className="px-[calc(var(--logos-gap)/2)]"
                    aria-hidden={isRepeat || undefined}
                  >
                    <span
                      className="
                        logos-logo
                        block
                        h-12
                        w-40
                        bg-[color-mix(in_srgb,currentColor_60%,transparent)]
                        [mask:var(--logo)_center/contain_no-repeat]
                        [-webkit-mask:var(--logo)_center/contain_no-repeat]
                      "
                      role="img"
                      aria-label={logo.alt}
                      style={{
                        "--logo": `url("${logo.imageUrl}")`,
                      }}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Section>
    );
  },
};

export default Logos;
