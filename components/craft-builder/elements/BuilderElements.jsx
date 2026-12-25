"use client";

import { useNode } from "@craftjs/core";

function useElementNode() {
  const {
    id,
    selected,
    connectors: { connect, drag },
    actions,
  } = useNode((node) => ({
    id: node.id,
    selected: node.events.selected,
  }));

  const ref = (element) => {
    if (element) {
      connect(drag(element));
    }
  };

  return { ref, selected };
}

function ElementDeleteButton({ remove }) {
  return (
    <button
      type="button"
      onClick={remove}
      onMouseDown={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
      className="absolute right-2 top-2 z-50 rounded bg-red-600 px-2 py-1 text-xs font-medium text-white shadow hover:bg-red-700"
    >
      Delete
    </button>
  );
}

// Shared selection wrapper classes
function selectionClass(selected) {
  return selected ? "ring-2 ring-blue-500 ring-offset-2" : "";
}

export function Page({ children, className = "", style = {} }) {
  const { ref, selected } = useElementNode();

  return (
    <main
      ref={ref}
      style={style}
      className={`relative min-h-[500px] w-full bg-white p-6 ${selectionClass(
        selected,
      )} ${className}`}
    >
      {children}
    </main>
  );
}

export function Session({
  children,
  title = "New Session",
  className = "",
  style = {},
}) {
  const { ref, selected, remove } = useElementNode();

  return (
    <section
      ref={ref}
      style={style}
      className={`relative mb-5 min-h-32 rounded-lg border-2 border-dashed border-blue-300 bg-blue-50 p-5 ${selectionClass(
        selected,
      )} ${className}`}
    >
      {title && (
        <div className="mb-4 text-xs font-semibold uppercase tracking-wide text-blue-600">
          {title}
        </div>
      )}

      {children}
    </section>
  );
}

export function Container({ children, className = "", style = {} }) {
  const { ref, selected, remove } = useElementNode();

  return (
    <div
      ref={ref}
      style={style}
      className={`relative min-h-20 rounded-lg border border-gray-300 bg-white p-4 ${selectionClass(
        selected,
      )} ${className}`}
    >
      {children}
    </div>
  );
}

export function Section({ children, className = "", style = {} }) {
  const { ref, selected, remove } = useElementNode();

  return (
    <section
      ref={ref}
      style={style}
      className={`relative min-h-20 rounded-lg bg-gray-100 p-5 ${selectionClass(
        selected,
      )} ${className}`}
    >
      {children}
    </section>
  );
}

export function Heading({ text = "New Heading", className = "", style = {} }) {
  const { ref, selected, remove } = useElementNode();

  return (
    <div ref={ref} className={`relative ${selectionClass(selected)}`}>
      <h2
        style={style}
        className={`mb-3 text-2xl font-bold text-gray-900 ${className}`}
      >
        {text}
      </h2>
    </div>
  );
}

export function TextBlock({
  text = "Enter your text here.",
  className = "",
  style = {},
}) {
  const { ref, selected, remove } = useElementNode();

  return (
    <div ref={ref} className={`relative ${selectionClass(selected)}`}>
      <p style={style} className={`mb-3 text-base text-gray-700 ${className}`}>
        {text}
      </p>
    </div>
  );
}

export function ImageBlock({
  src = "https://placehold.co/600x300",
  alt = "Image",
  className = "",
  style = {},
}) {
  const { ref, selected, remove } = useElementNode();

  return (
    <div ref={ref} className={`relative ${selectionClass(selected)}`}>
      <img
        src={src}
        alt={alt}
        style={style}
        className={`max-w-full rounded-lg ${className}`}
      />
    </div>
  );
}

export function ButtonBlock({
  label = "Click Me",
  className = "",
  style = {},
}) {
  const { ref, selected, remove } = useElementNode();

  return (
    <div
      ref={ref}
      className={`relative inline-block ${selectionClass(selected)}`}
    >
      <button
        type="button"
        style={style}
        className={`rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 ${className}`}
      >
        {label}
      </button>
    </div>
  );
}

export function Cards({
  title = "Card Title",
  description = "Card description goes here.",
  className = "",
  style = {},
}) {
  const { ref, selected, remove } = useElementNode();

  return (
    <div
      ref={ref}
      style={style}
      className={`relative rounded-lg border bg-white p-5 shadow-sm ${selectionClass(
        selected,
      )} ${className}`}
    >
      <h3 className="mb-2 text-lg font-semibold">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

export function VideoBlock({ src = "", className = "", style = {} }) {
  const { ref, selected, remove } = useElementNode();

  return (
    <div ref={ref} className={`relative ${selectionClass(selected)}`}>
      <video
        controls
        src={src || undefined}
        style={style}
        className={`w-full rounded-lg bg-black ${className}`}
      >
        Your browser does not support video.
      </video>
    </div>
  );
}

Page.craft = { displayName: "Page" };
Session.craft = { displayName: "Session" };
Container.craft = { displayName: "Container" };
Section.craft = { displayName: "Section" };
Heading.craft = { displayName: "Heading" };
TextBlock.craft = { displayName: "Text" };
ImageBlock.craft = { displayName: "Image" };
ButtonBlock.craft = { displayName: "Button" };
Cards.craft = { displayName: "Cards" };
VideoBlock.craft = { displayName: "Video" };
