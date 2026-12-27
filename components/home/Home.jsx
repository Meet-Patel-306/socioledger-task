"use client";

import { useEffect, useState } from "react";
import { Render } from "@puckeditor/core";

import conf from "../puck-builder/config";

export default function HomeSitePage() {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getPages() {
      try {
        setLoading(true);
        setError(false);
        setPage(null);
        const res = await fetch(`/api/page/home`);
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
    getPages();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading page...
      </div>
    );
  }

  if (error || !page) {
    // Homepage does not exist
    if (!page && !error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-black">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Website Coming Soon
          </h1>

          <p className="mt-4 max-w-md text-gray-500 leading-7">
            We're currently building this website. Our team is working on
            creating something amazing. Please visit us again later.
          </p>

          <p className="mt-8 text-sm text-gray-400">
            Thank you for your patience!
          </p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex min-h-screen items-center justify-center">
          <p>Something went wrong. Please try again later.</p>
        </div>
      );
    }
  }

  return <Render config={conf} data={page.data} />;
}
