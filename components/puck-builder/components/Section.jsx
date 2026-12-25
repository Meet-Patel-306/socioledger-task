import { forwardRef } from "react";

/**
 * Section background options.
 */
export const sectionBackgroundField = {
  type: "radio",
  label: "Color",
  options: [
    { label: "Default", value: "default" },
    { label: "Subtle", value: "subtle" },
    { label: "Inverse", value: "inverse" },
  ],
  ai: {
    instructions:
      "Use 'default' for most sections. Use 'subtle' or 'inverse' to set a section apart, and 'inverse' at most twice per page.",
  },
};

/**
 * Section backdrop options.
 */
export const sectionBackdropField = {
  type: "radio",
  label: "Pattern",
  options: [
    { label: "None", value: "none" },
    { label: "Grid", value: "grid" },
  ],
  ai: {
    instructions:
      "Use 'none' for most sections. Use 'grid' to give one or two standout sections, such as the hero, a faint grid behind the content.",
  },
};

/**
 * Main Section component.
 */
export const Section = forwardRef(
  (
    {
      children,
      className = "",
      maxWidth = "1280px",
      style = {},
      background = "default",
      backdrop = "none",
      spaced = false,
      padding,
    },
    ref,
  ) => {
    const backgroundStyles = {
      default: "",
      subtle: "bg-[var(--site-color-background-subtle)]",
      inverse: `
        bg-[var(--site-color-background-inverse)]
        text-[var(--site-color-text-inverse)]
        [--site-color-accent:var(--site-color-accent-inverse)]
        [--site-color-accent-hover:var(--site-color-accent-inverse-hover)]
        [--site-color-on-accent:var(--site-color-on-accent-inverse)]
      `,
    };

    const sectionStyles = `
      relative
      ${backgroundStyles[background] || ""}
      ${spaced ? "py-[min(var(--section-padding,160px),max(80px,11vw))]" : ""}
      ${
        backdrop === "grid"
          ? `
            isolate
            before:pointer-events-none
            before:absolute before:inset-0
            before:-z-10
            before:bg-[linear-gradient(to_right,color-mix(in_srgb,currentColor_8%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,currentColor_8%,transparent)_1px,transparent_1px)]
            before:bg-[length:56px_56px]
            before:bg-center
            before:[mask-image:radial-gradient(farthest-side,black,transparent)]
            before:content-['']
          `
          : ""
      }
      ${className}
    `;

    return (
      <div
        ref={ref}
        className={sectionStyles}
        style={{
          ...style,
          ...(padding ? { "--section-padding": padding } : {}),
        }}
      >
        <div
          className="
            mx-auto h-full w-full
            px-4 md:px-5
            [.Section_.Section_&]:px-0
          "
          style={{ maxWidth }}
        >
          {children}
        </div>
      </div>
    );
  },
);

Section.displayName = "Section";

export default Section;
