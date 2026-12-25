"use client";

import { Editor, Element, Frame, useEditor } from "@craftjs/core";
import { Suspense } from "react";

import BuilderSidebar from "./BuilderSidebar";
import BuilderSettings from "./BuilderSettings";

import {
  Page,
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

const resolver = {
  Page,
  Session,
  Container,
  Section,
  Heading,
  TextBlock,
  ImageBlock,
  ButtonBlock,
  Cards,
  VideoBlock,
};

function BuilderToolbar() {
  const { query, actions } = useEditor();

  function saveLayout() {
    const json = query.serialize();

    localStorage.setItem("craft-builder-layout", json);

    console.log("Saved layout:", json);
    alert("Layout saved in browser storage!");
  }

  function loadLayout() {
    const savedLayout = localStorage.getItem("craft-builder-layout");

    if (!savedLayout) {
      alert("No saved layout found.");
      return;
    }

    try {
      actions.deserialize(savedLayout);
      alert("Layout loaded successfully!");
    } catch (error) {
      console.error("Unable to load layout:", error);
      alert("Could not load the saved layout.");
    }
  }

  return (
    <header className="flex items-center justify-between border-b bg-white px-5 py-3">
      <div>
        <h1 className="font-semibold">Dynamic CMS Builder</h1>
        <p className="text-xs text-gray-500">Craft.js Editor</p>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={loadLayout}
          className="rounded-md border px-4 py-2 text-sm hover:bg-gray-100"
        >
          Load Layout
        </button>

        <button
          type="button"
          onClick={saveLayout}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          Save Layout
        </button>
      </div>
    </header>
  );
}

function BuilderContent() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-gray-100">
      <BuilderToolbar />

      <div className="flex min-h-0 flex-1">
        <BuilderSidebar />

        <main className="min-w-0 flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-5xl">
            <div className="mb-4">
              <h2 className="font-semibold">Page Canvas</h2>
              <p className="text-xs text-gray-500">
                Drag elements from the left sidebar.
              </p>
            </div>

            <div className="rounded-lg border bg-white p-4 shadow-sm">
              <Suspense
                fallback={
                  <div className="flex min-h-[500px] items-center justify-center text-gray-500">
                    Loading page builder...
                  </div>
                }
              >
                <Frame>
                  <Element is={Page} canvas />
                </Frame>
              </Suspense>
            </div>
          </div>
        </main>

        <BuilderSettings />
      </div>
    </div>
  );
}

export default function CraftBuilder() {
  return (
    <Editor
      resolver={resolver}
      indicator={{
        success: "#2563eb",
        error: "#dc2626",
      }}
    >
      <BuilderContent />
    </Editor>
  );
}
