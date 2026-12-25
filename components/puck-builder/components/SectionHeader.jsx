import { Button } from "./Button";

/**
 * Fields for the SectionHeader component.
 */
export const sectionHeaderFields = {
  eyebrow: {
    type: "text",
    label: "Eyebrow",
  },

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

  buttons: {
    type: "array",
    label: "Buttons",
    max: 2,

    getItemSummary: (item) => item.label || "Button",

    arrayFields: {
      label: {
        type: "text",
        label: "Label",
        contentEditable: true,
      },

      href: {
        type: "text",
        label: "URL",
      },

      variant: {
        type: "select",
        label: "Variant",
        options: [
          { label: "Primary", value: "primary" },
          { label: "Secondary", value: "secondary" },
        ],
      },
    },

    defaultItemProps: {
      label: "Button",
      href: "#",
    },
  },
};

/**
 * Renders section header action buttons.
 */
export const SectionHeaderActions = ({ buttons = [] }) => {
  if (!buttons.length) return null;

  return (
    <div className="mt-3 flex flex-wrap items-center gap-3">
      {buttons.map((button, index) => (
        <Button
          key={`${button.label}-${index}`}
          href={button.href || "#"}
          variant={button.variant || "primary"}
          size="large"
        >
          {button.label}
        </Button>
      ))}
    </div>
  );
};

/**
 * Main SectionHeader component.
 */
export const SectionHeader = ({
  eyebrow,
  title,
  description,
  buttons = [],
  align = "start",
  size = "section",
  titleAs: Title = "h2",
}) => {
  const isCentered = align === "center";
  const isDisplay = size === "display";

  return (
    <div
      className={`
        flex flex-col gap-5
        ${isCentered ? "items-center text-center" : "items-start text-left"}
      `}
    >
      {/* Eyebrow */}
      {eyebrow && (
        <span
          className={`
            text-[13px] font-bold uppercase tracking-[0.12em]
            text-current/75
            ${
              isDisplay
                ? `
                  inline-flex items-center gap-2
                  rounded-full border border-current/20
                  px-3.5 py-1.5
                  text-sm font-semibold normal-case tracking-normal
                  text-current
                  before:h-1.5 before:w-1.5
                  before:shrink-0 before:rounded-full
                  before:bg-current before:content-['']
                `
                : ""
            }
          `}
        >
          {eyebrow}
        </span>
      )}

      {/* Title */}
      {title && (
        <Title
          className={`
            m-0
            text-[length:var(--site-heading-2)]
            font-extrabold
            leading-[1.05]
            tracking-[-0.035em]
            [text-wrap:balance]
            ${
              isDisplay
                ? `
                  text-[length:var(--site-heading-1)]
                  leading-[0.98]
                  tracking-[-0.045em]
                `
                : ""
            }
          `}
        >
          {title}
        </Title>
      )}

      {/* Description */}
      {description && (
        <div
          className="
            max-w-[40rem]
            text-[length:var(--site-text-lead)]
            leading-[1.6]
            text-current/70
            [text-wrap:pretty]
            [&>p]:m-0
          "
        >
          {description}
        </div>
      )}

      {/* Actions */}
      <SectionHeaderActions buttons={buttons} />
    </div>
  );
};

export default SectionHeader;
