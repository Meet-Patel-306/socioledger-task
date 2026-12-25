"use client";

import { Children } from "react";
import { FieldGroup, FieldTab } from "@puckeditor/core";

/**
 * Checks whether a field group contains visible content.
 */
const hasFields = (fields) => Children.toArray(fields).length > 0;

/**
 * Renders component settings inside shared editor tabs.
 *
 * Available tabs:
 * - Content
 * - Data
 * - Appearance
 *
 * Appearance can contain:
 * - Background group
 * - Layout group
 */
export const FieldTabs = ({
  content,
  data,
  appearance,
  backgroundGroup,
  layoutGroup,
}) => {
  const showContent = hasFields(content);
  const showData = hasFields(data);

  const showBackground = hasFields(backgroundGroup);
  const showLayout = hasFields(layoutGroup);

  const showAppearance = hasFields(appearance) || showBackground || showLayout;

  return (
    <>
      {showContent && <FieldTab label="Content">{content}</FieldTab>}

      {showData && <FieldTab label="Data">{data}</FieldTab>}

      {showAppearance && (
        <FieldTab label="Appearance">
          {appearance}

          {showBackground && (
            <FieldGroup label="Background" defaultExpanded>
              {backgroundGroup}
            </FieldGroup>
          )}

          {showLayout && (
            <FieldGroup label="Layout" defaultExpanded>
              {layoutGroup}
            </FieldGroup>
          )}
        </FieldTab>
      )}
    </>
  );
};

export default FieldTabs;
