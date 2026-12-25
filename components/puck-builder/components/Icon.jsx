import dynamic from "next/dynamic";
import dynamicIconImports from "lucide-react/dynamicIconImports";

const iconNames = [
  "align-left",
  "feather",
  "git-merge",
  "github",
  "pen-tool",
  "plug",
  "activity",
  "badge-check",
  "book-open",
  "briefcase",
  "building-2",
  "chart-no-axes-column-increasing",
  "circle-check",
  "cloud",
  "code",
  "database",
  "globe",
  "heart",
  "lightbulb",
  "lock",
  "rocket",
  "shield-check",
  "sparkles",
  "users",
];

/**
 * Dynamically load Lucide icons on demand.
 * This avoids bundling every icon upfront.
 */
const iconComponents = Object.fromEntries(
  iconNames.map((name) => [
    name,
    dynamic(dynamicIconImports[name], {
      ssr: true,
      loading: () => null,
    }),
  ]),
);

/**
 * Field configuration for selecting an icon.
 */
export const iconField = {
  type: "select",
  label: "Icon",
  options: iconNames.map((name) => ({
    label: name,
    value: name,
  })),
};

/**
 * Renders a Lucide icon by name.
 * Unknown icon names render nothing.
 */
export const Icon = ({ name, ...props }) => {
  const IconComponent = iconComponents[name];

  if (!IconComponent) return null;

  return <IconComponent aria-hidden="true" focusable="false" {...props} />;
};

export default Icon;
