"use client";

import { Puck } from "@puckeditor/core";
import { useState, useEffect } from "react";

import conf from "./config";
import { initialData } from "./initial-data";

function Editor({ pageData = initialData }) {
  const [saving, setSaving] = useState(false);

  const handlePublish = async (data) => {
    try {
      setSaving(true);
      const title = data.root?.props?.title || "Untitled Page";
      const res = await fetch("/api/page", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slug: title,
          title,
          data,
        }),
      });
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.message || result.msg || "Failed to save page");
      }
      console.log("Page saved successfully:", result);
    } catch (err) {
      console.log("Publish error:", err);
      alert(err.message || "Failed to save page");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Puck config={conf} data={pageData} onPublish={handlePublish} />

      {saving && (
        <div className="fixed bottom-4 right-4 rounded-lg bg-black px-4 py-2 text-white">
          Saving page...
        </div>
      )}
    </div>
  );
}

export default function PuckEditor({ slug = null }) {
  const [page, setPage] = useState(initialData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getPages() {
      try {
        let res;
        if (!slug) res = await fetch("/api/page");
        else res = await fetch(`/api/page/${slug}`);
        if (!res.ok) {
          console.log(res);
          throw new Error("Failed to fetch pages");
        }
        const body = await res.json();
        console.log(body);
        const savedPage = body.data?.data;
        setPage(savedPage || initialData);
      } catch (err) {
        console.log("Page loading error:", err);
        setPage(initialData);
      } finally {
        setLoading(false);
      }
    }

    getPages();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading page builder...
      </div>
    );
  }

  return <Editor pageData={page} />;
}
