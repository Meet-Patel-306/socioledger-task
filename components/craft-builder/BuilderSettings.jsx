"use client";

import { useState } from "react";
import { useEditor } from "@craftjs/core";

const tabs = ["Content", "Style", "Advanced"];

const styleDefaults = {
  color: "#111827",
  backgroundColor: "#ffffff",
  display: "block",
  fontSize: "16px",
  fontWeight: "400",
  textAlign: "left",
  padding: "0px",
  margin: "0px",
  gap: "0px",
  borderWidth: "0px",
  borderStyle: "solid",
  borderColor: "#e5e7eb",
  borderRadius: "0px",
  width: "100%",
  height: "auto",
  opacity: "1",
};

function Section({ title, children, defaultOpen = false }) {
  return (
    <details open={defaultOpen} className="group border-b border-slate-100">
      <summary className="flex cursor-pointer select-none list-none items-center justify-between px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 group-open:text-indigo-700 [&::-webkit-details-marker]:hidden">
        {title}
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-slate-100 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:bg-indigo-50 group-open:text-indigo-600">
          ▾
        </span>
      </summary>

      <div className="space-y-4 px-4 pb-4 pt-2">{children}</div>
    </details>
  );
}

function Field({ label, children }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium capitalize text-slate-500">
        {label}
      </label>
      {children}
    </div>
  );
}

function TextInput({ value, onChange, placeholder = "" }) {
  return (
    <input
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full min-w-0 px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
    />
  );
}

function SelectInput({ value, onChange, options }) {
  return (
    <select
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      className="w-full cursor-pointer px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

function ColorInput({ value, onChange }) {
  const colorValue = /^#[0-9a-f]{6}$/i.test(value || "") ? value : "#ffffff";

  return (
    <div className="flex gap-2">
      <input
        type="color"
        value={colorValue}
        onChange={(e) => onChange(e.target.value)}
        className="h-[38px] w-11 shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white p-1 shadow-sm transition hover:border-indigo-400"
      />
      <TextInput value={value} onChange={onChange} placeholder="#ffffff" />
    </div>
  );
}

function NumberWithUnit({ value, onChange, placeholder = "0px" }) {
  return (
    <TextInput value={value} onChange={onChange} placeholder={placeholder} />
  );
}

export default function BuilderSettings() {
  const [activeTab, setActiveTab] = useState("Content");

  const { selectedId, selectedNode, actions } = useEditor((state) => {
    const selectedId = Array.from(state.events.selected)[0];

    return {
      selectedId,
      selectedNode: selectedId ? state.nodes[selectedId] : null,
    };
  });

  if (!selectedNode) {
    return (
      <aside className="flex w-80 shrink-0 flex-col border-l border-slate-200 bg-gradient-to-b from-white to-slate-50">
        <div className="border-b border-slate-200 p-4">
          <h2 className="text-base font-semibold tracking-tight text-slate-900">
            Element Settings
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Select an element on the canvas to edit it.
          </p>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-2xl text-indigo-600 ring-8 ring-indigo-50/50">
            ◈
          </div>
          <p className="text-sm font-semibold text-slate-700">
            No element selected
          </p>
          <p className="mt-1 max-w-[14rem] text-xs leading-relaxed text-slate-400">
            Click a Session, Container, or another element.
          </p>
        </div>
      </aside>
    );
  }

  const props = selectedNode.data.props || {};
  const style = props.style || {};
  const displayName = selectedNode.data.displayName || "Element";

  function updateProp(key, value) {
    actions.setProp(selectedId, (current) => {
      current[key] = value;
    });
  }

  function updateStyle(key, value) {
    actions.setProp(selectedId, (current) => {
      current.style = {
        ...(current.style || {}),
        [key]: value,
      };
    });
  }

  function deleteElement() {
    if (confirm("Delete this element?")) {
      actions.delete(selectedId);
    }
  }

  const contentFields = [
    { key: "text", label: "Text", multiline: true },
    { key: "title", label: "Title" },
    { key: "description", label: "Description", multiline: true },
    { key: "label", label: "Button Label" },
    { key: "src", label: "Image / Video URL" },
    { key: "alt", label: "Image Alt Text" },
  ].filter((field) => typeof props[field.key] === "string");

  const css = (key) => style[key] ?? styleDefaults[key] ?? "";

  return (
    <aside className="flex w-80 shrink-0 flex-col overflow-hidden border-l border-slate-200 bg-white">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-4">
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold tracking-tight text-slate-900">
            {displayName} Settings
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Customize selected element
          </p>
        </div>

        <button
          type="button"
          onClick={deleteElement}
          title="Delete element"
          className="shrink-0 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-100 active:scale-95"
        >
          Delete
        </button>
      </div>

      {/* Tabs */}
      <div className="mx-3 my-3 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
              activeTab === tab
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto border-t border-slate-100">
        {activeTab === "Content" && (
          <>
            <Section title="Content" defaultOpen>
              {contentFields.length === 0 ? (
                <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-3 text-center text-xs text-slate-500">
                  No editable content properties for this element.
                </p>
              ) : (
                contentFields.map((field) => (
                  <Field key={field.key} label={field.label}>
                    {field.multiline ? (
                      <textarea
                        rows={3}
                        value={props[field.key] || ""}
                        onChange={(e) => updateProp(field.key, e.target.value)}
                        className="w-full resize-y p-3 text-sm leading-relaxed rounded-lg border border-slate-200 bg-white text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                      />
                    ) : (
                      <TextInput
                        value={props[field.key]}
                        onChange={(value) => updateProp(field.key, value)}
                      />
                    )}
                  </Field>
                ))
              )}
            </Section>

            <Section title="Element Class">
              <Field label="Custom Tailwind Classes">
                <textarea
                  rows={5}
                  value={props.className || ""}
                  onChange={(e) => updateProp("className", e.target.value)}
                  placeholder="bg-blue-500 p-4 rounded-lg"
                  className="w-full p-3 font-mono text-xs leading-relaxed rounded-lg border border-slate-200 bg-white text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </Field>
            </Section>
          </>
        )}

        {activeTab === "Style" && (
          <>
            <Section title="Colors" defaultOpen>
              <Field label="Text Color">
                <ColorInput
                  value={css("color")}
                  onChange={(value) => updateStyle("color", value)}
                />
              </Field>

              <Field label="Background Color">
                <ColorInput
                  value={css("backgroundColor")}
                  onChange={(value) => updateStyle("backgroundColor", value)}
                />
              </Field>
            </Section>

            <Section title="Typography" defaultOpen>
              <Field label="Font Size">
                <NumberWithUnit
                  value={css("fontSize")}
                  onChange={(value) => updateStyle("fontSize", value)}
                  placeholder="16px"
                />
              </Field>

              <Field label="Font Weight">
                <SelectInput
                  value={css("fontWeight")}
                  onChange={(value) => updateStyle("fontWeight", value)}
                  options={[
                    { label: "Thin", value: "100" },
                    { label: "Light", value: "300" },
                    { label: "Normal", value: "400" },
                    { label: "Medium", value: "500" },
                    { label: "Semibold", value: "600" },
                    { label: "Bold", value: "700" },
                    { label: "Extra Bold", value: "800" },
                    { label: "Black", value: "900" },
                  ]}
                />
              </Field>

              <Field label="Text Alignment">
                <SelectInput
                  value={css("textAlign")}
                  onChange={(value) => updateStyle("textAlign", value)}
                  options={[
                    { label: "Left", value: "left" },
                    { label: "Center", value: "center" },
                    { label: "Right", value: "right" },
                    { label: "Justify", value: "justify" },
                  ]}
                />
              </Field>

              <Field label="Line Height">
                <TextInput
                  value={css("lineHeight")}
                  onChange={(value) => updateStyle("lineHeight", value)}
                  placeholder="1.5"
                />
              </Field>

              <Field label="Letter Spacing">
                <TextInput
                  value={css("letterSpacing")}
                  onChange={(value) => updateStyle("letterSpacing", value)}
                  placeholder="0px"
                />
              </Field>
            </Section>

            <Section title="Layout & Display" defaultOpen>
              <Field label="Display">
                <SelectInput
                  value={css("display")}
                  onChange={(value) => updateStyle("display", value)}
                  options={[
                    { label: "Block", value: "block" },
                    { label: "Inline", value: "inline" },
                    { label: "Inline Block", value: "inline-block" },
                    { label: "Flex", value: "flex" },
                    { label: "Inline Flex", value: "inline-flex" },
                    { label: "Grid", value: "grid" },
                    { label: "None", value: "none" },
                  ]}
                />
              </Field>

              <Field label="Width">
                <TextInput
                  value={css("width")}
                  onChange={(value) => updateStyle("width", value)}
                  placeholder="100%"
                />
              </Field>

              <Field label="Height">
                <TextInput
                  value={css("height")}
                  onChange={(value) => updateStyle("height", value)}
                  placeholder="auto"
                />
              </Field>

              <Field label="Min Height">
                <TextInput
                  value={css("minHeight")}
                  onChange={(value) => updateStyle("minHeight", value)}
                  placeholder="100px"
                />
              </Field>

              <Field label="Gap">
                <TextInput
                  value={css("gap")}
                  onChange={(value) => updateStyle("gap", value)}
                  placeholder="16px"
                />
              </Field>
            </Section>

            {["flex", "inline-flex"].includes(css("display")) && (
              <Section title="Flexbox" defaultOpen>
                <Field label="Direction">
                  <SelectInput
                    value={css("flexDirection") || "row"}
                    onChange={(value) => updateStyle("flexDirection", value)}
                    options={[
                      { label: "Row", value: "row" },
                      { label: "Column", value: "column" },
                      { label: "Row Reverse", value: "row-reverse" },
                      { label: "Column Reverse", value: "column-reverse" },
                    ]}
                  />
                </Field>

                <Field label="Justify Content">
                  <SelectInput
                    value={css("justifyContent") || "flex-start"}
                    onChange={(value) => updateStyle("justifyContent", value)}
                    options={[
                      { label: "Start", value: "flex-start" },
                      { label: "Center", value: "center" },
                      { label: "End", value: "flex-end" },
                      { label: "Space Between", value: "space-between" },
                      { label: "Space Around", value: "space-around" },
                      { label: "Space Evenly", value: "space-evenly" },
                    ]}
                  />
                </Field>

                <Field label="Align Items">
                  <SelectInput
                    value={css("alignItems") || "stretch"}
                    onChange={(value) => updateStyle("alignItems", value)}
                    options={[
                      { label: "Stretch", value: "stretch" },
                      { label: "Start", value: "flex-start" },
                      { label: "Center", value: "center" },
                      { label: "End", value: "flex-end" },
                    ]}
                  />
                </Field>

                <Field label="Flex Wrap">
                  <SelectInput
                    value={css("flexWrap") || "nowrap"}
                    onChange={(value) => updateStyle("flexWrap", value)}
                    options={[
                      { label: "No Wrap", value: "nowrap" },
                      { label: "Wrap", value: "wrap" },
                      { label: "Wrap Reverse", value: "wrap-reverse" },
                    ]}
                  />
                </Field>
              </Section>
            )}

            {css("display") === "grid" && (
              <Section title="Grid">
                <Field label="Grid Columns">
                  <TextInput
                    value={css("gridTemplateColumns")}
                    onChange={(value) =>
                      updateStyle("gridTemplateColumns", value)
                    }
                    placeholder="repeat(3, 1fr)"
                  />
                </Field>

                <Field label="Grid Rows">
                  <TextInput
                    value={css("gridTemplateRows")}
                    onChange={(value) => updateStyle("gridTemplateRows", value)}
                    placeholder="auto"
                  />
                </Field>

                <Field label="Justify Items">
                  <SelectInput
                    value={css("justifyItems") || "stretch"}
                    onChange={(value) => updateStyle("justifyItems", value)}
                    options={[
                      { label: "Stretch", value: "stretch" },
                      { label: "Start", value: "start" },
                      { label: "Center", value: "center" },
                      { label: "End", value: "end" },
                    ]}
                  />
                </Field>

                <Field label="Align Items">
                  <SelectInput
                    value={css("alignItems") || "stretch"}
                    onChange={(value) => updateStyle("alignItems", value)}
                    options={[
                      { label: "Stretch", value: "stretch" },
                      { label: "Start", value: "start" },
                      { label: "Center", value: "center" },
                      { label: "End", value: "end" },
                    ]}
                  />
                </Field>
              </Section>
            )}

            <Section title="Spacing">
              {["padding", "margin"].map((key) => (
                <Field
                  key={key}
                  label={key === "padding" ? "Padding" : "Margin"}
                >
                  <TextInput
                    value={css(key)}
                    onChange={(value) => updateStyle(key, value)}
                    placeholder="16px"
                  />
                </Field>
              ))}
            </Section>

            <Section title="Border">
              <Field label="Border Width">
                <TextInput
                  value={css("borderWidth")}
                  onChange={(value) => updateStyle("borderWidth", value)}
                  placeholder="1px"
                />
              </Field>

              <Field label="Border Style">
                <SelectInput
                  value={css("borderStyle") || "solid"}
                  onChange={(value) => updateStyle("borderStyle", value)}
                  options={[
                    { label: "Solid", value: "solid" },
                    { label: "Dashed", value: "dashed" },
                    { label: "Dotted", value: "dotted" },
                    { label: "Double", value: "double" },
                    { label: "None", value: "none" },
                  ]}
                />
              </Field>

              <Field label="Border Color">
                <ColorInput
                  value={css("borderColor")}
                  onChange={(value) => updateStyle("borderColor", value)}
                />
              </Field>

              <Field label="Border Radius">
                <TextInput
                  value={css("borderRadius")}
                  onChange={(value) => updateStyle("borderRadius", value)}
                  placeholder="8px"
                />
              </Field>
            </Section>

            <Section title="Effects">
              <Field label="Opacity (0–1)">
                <TextInput
                  value={css("opacity")}
                  onChange={(value) => updateStyle("opacity", value)}
                  placeholder="1"
                />
              </Field>

              <Field label="Box Shadow">
                <TextInput
                  value={css("boxShadow")}
                  onChange={(value) => updateStyle("boxShadow", value)}
                  placeholder="0 4px 12px rgba(0,0,0,.1)"
                />
              </Field>
            </Section>
          </>
        )}

        {activeTab === "Advanced" && (
          <>
            <Section title="Custom CSS Classes" defaultOpen>
              <Field label="Tailwind Class Name">
                <textarea
                  rows={7}
                  value={props.className || ""}
                  onChange={(e) => updateProp("className", e.target.value)}
                  placeholder="bg-blue-500 p-4 rounded-xl shadow-lg"
                  className="w-full p-3 font-mono text-xs leading-relaxed rounded-lg border border-slate-200 bg-white text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </Field>

              <p className="rounded-lg bg-indigo-50 p-3 text-xs leading-relaxed text-indigo-700">
                Tailwind classes are applied to the selected element. Runtime
                classes need matching CSS to be generated by Tailwind.
              </p>
            </Section>

            <Section title="Position">
              <Field label="Position Type">
                <SelectInput
                  value={css("position") || "static"}
                  onChange={(value) => updateStyle("position", value)}
                  options={[
                    { label: "Static", value: "static" },
                    { label: "Relative", value: "relative" },
                    { label: "Absolute", value: "absolute" },
                    { label: "Fixed", value: "fixed" },
                    { label: "Sticky", value: "sticky" },
                  ]}
                />
              </Field>

              {["top", "right", "bottom", "left"].map((key) => (
                <Field key={key} label={key}>
                  <TextInput
                    value={css(key)}
                    onChange={(value) => updateStyle(key, value)}
                    placeholder="auto"
                  />
                </Field>
              ))}

              <Field label="Z Index">
                <TextInput
                  value={css("zIndex")}
                  onChange={(value) => updateStyle("zIndex", value)}
                  placeholder="0"
                />
              </Field>
            </Section>
          </>
        )}
      </div>

      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3">
        <p className="truncate text-xs font-medium text-slate-500">
          Selected: {displayName}
        </p>
      </div>
    </aside>
  );
}
