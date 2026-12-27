"use client";

import { useEffect, useState } from "react";
import { Render } from "@puckeditor/core";

import conf from "../puck-builder/config";

export default function SitePage({ slug }) {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getPages() {
      try {
        setLoading(true);
        setError(false);
        setPage(null);
        const res = await fetch(`/api/page/${slug}`);
        if (!res.ok) {
          throw new Error("Page not found");
        }
        const body = await res.json();
        const savedPage = body.data;
        if (!savedPage) {
          throw new Error("Page data not found");
        }
        setPage(savedPage);
      } catch (err) {
        console.error("Site page loading error:", err);
        setPage(null);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      getPages();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading page...
      </div>
    );
  }

  if (error || !page) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3">
        <h1 className="text-3xl font-bold">404</h1>
        <p className="text-gray-500">Page not found</p>
      </div>
    );
  }

  return <Render config={conf} data={page.data} />;
}
