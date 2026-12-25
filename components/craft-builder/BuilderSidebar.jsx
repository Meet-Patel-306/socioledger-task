"use client";

import { Element, useEditor } from "@craftjs/core";

import {
  Session,
  Container,
  Section,
  Heading,
  TextBlock,
  ImageBlock,
  ButtonBlock,
  Cards,
  VideoBlock,
} from "./elements/BuilderElements";

const widgets = [
  {
    label: "Session",
    icon: "▣",
    element: <Element is={Session} canvas />,
  },
  {
    label: "Container",
    icon: "▤",
    element: <Element is={Container} canvas />,
  },
  {
    label: "Section",
    icon: "▥",
    element: <Element is={Section} canvas />,
  },
  {
    label: "Heading",
    icon: "H",
    element: <Heading text="New Heading" />,
  },
  {
    label: "Text",
    icon: "T",
    element: <TextBlock text="New Text" />,
  },
  {
    label: "Image",
    icon: "▧",
    element: <ImageBlock />,
  },
  {
    label: "Button",
    icon: "▰",
    element: <ButtonBlock />,
  },
  {
    label: "Cards",
    icon: "▦",
    element: <Cards />,
  },
  {
    label: "Video",
    icon: "▷",
    element: <VideoBlock />,
  },
];

export default function BuilderSidebar() {
  const { connectors } = useEditor();

  return (
    <aside className="flex w-64 shrink-0 flex-col overflow-y-auto border-r border-slate-200 bg-gradient-to-b from-white to-slate-50">
      <div className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 px-4 py-4 backdrop-blur">
        <h2 className="text-base font-semibold tracking-tight text-slate-900">
          Elements
        </h2>

        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          Drag elements into your page.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 p-4">
        {widgets.map((widget) => (
          <div
            key={widget.label}
            ref={(ref) => {
              if (ref) {
                connectors.create(ref, widget.element);
              }
            }}
            className="group flex cursor-grab select-none flex-col items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-2 py-4 text-xs font-medium text-slate-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-700 hover:shadow-md hover:shadow-indigo-100 active:translate-y-0 active:scale-95 active:cursor-grabbing motion-reduce:transform-none motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-lg text-slate-700 transition-colors duration-200 group-hover:bg-indigo-600 group-hover:text-white"
            >
              {widget.icon}
            </span>
            {widget.label}
          </div>
        ))}
      </div>
    </aside>
  );
}
