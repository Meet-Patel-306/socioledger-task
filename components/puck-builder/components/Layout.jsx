import { forwardRef } from "react";

import { FieldTabs } from "./FieldTabs";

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

/**
 * Renders nothing, so a field label can show without an icon.
 */
const NoIcon = () => null;

/**
 * Field for vertical padding, shared by every component.
 */
export const verticalPaddingField = {
  type: "select",
  label: "Vertical padding",
  options: [{ label: "0px", value: "0px" }, ...spacingOptions],
  ai: {
    required: false,
    instructions:
      "Vertical padding inside this component. Avoid padding both a parent and its child.",
  },
};

/**
 * Shared layout configuration field.
 */
export const layoutField = {
  type: "object",
  label: "Layout",
  labelIcon: <NoIcon />,
  collapsible: true,
  defaultExpanded: true,
  variant: "flush",

  objectFields: {
    spanCol: {
      label: "Grid columns",
      type: "number",
      min: 1,
      max: 12,
      ai: {
        required: false,
        instructions:
          "Applies only when this component is a direct child of a Grid. Do not exceed that Grid's numColumns value.",
      },
    },

    spanRow: {
      label: "Grid rows",
      type: "number",
      min: 1,
      max: 12,
      ai: {
        required: false,
        instructions:
          "Applies only when this component is a direct child of a Grid. Sets how many rows this component spans. The Grid creates rows automatically as its items wrap.",
      },
    },

    grow: {
      label: "Flex grow",
      type: "radio",
      options: [
        { label: "True", value: true },
        { label: "False", value: false },
      ],
      ai: {
        required: false,
        instructions:
          "Applies only when this component is a direct child of a Flex. Use true to fill available space.",
      },
    },

    padding: verticalPaddingField,
  },
};

/**
 * Layout wrapper component.
 */
const Layout = forwardRef(
  ({ children, className = "", layout = {}, style = {} }, ref) => {
    const spanCol = layout.spanCol
      ? Math.max(Math.min(Number(layout.spanCol), 12), 1)
      : undefined;

    const spanRow = layout.spanRow
      ? Math.max(Math.min(Number(layout.spanRow), 12), 1)
      : undefined;

    return (
      <div
        ref={ref}
        className={`block min-w-0 ${className}`}
        style={{
          gridColumn: spanCol ? `span ${spanCol}` : undefined,
          gridRow: spanRow ? `span ${spanRow}` : undefined,
          paddingTop: layout.padding || undefined,
          paddingBottom: layout.padding || undefined,
          flex: layout.grow ? "1 1 0%" : undefined,
          ...style,
        }}
      >
        {children}
      </div>
    );
  },
);

Layout.displayName = "Layout";

/**
 * Adds shared layout configuration to any Puck component.
 */
export function withLayout(componentConfig) {
  return {
    ...componentConfig,

    fields: {
      ...componentConfig.fields,
      layout: layoutField,
    },

    defaultProps: {
      ...componentConfig.defaultProps,
      layout: {
        spanCol: 1,
        spanRow: 1,
        padding: "0px",
        grow: false,
        ...componentConfig.defaultProps?.layout,
      },
    },

    // Components can define their own field rendering.
    // Otherwise, layout appears under Appearance.
    renderFields:
      componentConfig.renderFields ||
      (({ fields: { layout, ...otherFields } }) => (
        <FieldTabs content={Object.values(otherFields)} appearance={layout} />
      )),

    /**
     * Resolve layout fields according to the parent component.
     */
    resolveFields: async (data, params) => {
      const fields = componentConfig.resolveFields
        ? await componentConfig.resolveFields(data, params)
        : componentConfig.fields;

      const parentType = params.parent?.type;

      let visibleFields = {
        padding: layoutField.objectFields.padding,
      };

      if (parentType === "Grid") {
        visibleFields = {
          spanCol: layoutField.objectFields.spanCol,
          spanRow: layoutField.objectFields.spanRow,
          padding: layoutField.objectFields.padding,
        };
      } else if (parentType === "Flex") {
        visibleFields = {
          grow: layoutField.objectFields.grow,
          padding: layoutField.objectFields.padding,
        };
      }

      return {
        ...fields,
        layout: {
          ...layoutField,
          objectFields: visibleFields,
        },
      };
    },

    inline: true,

    render: (props) => (
      <Layout layout={props.layout} ref={props.puck.dragRef}>
        {componentConfig.render(props)}
      </Layout>
    ),
  };
}

export { Layout };
export default Layout;
