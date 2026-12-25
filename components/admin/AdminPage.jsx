"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const route = useRouter();

  useEffect(() => {
    async function getPages() {
      try {
        const res = await fetch("/api/page");
        if (!res.ok) {
          throw new Error("Failed to fetch pages");
        }
        const body = await res.json();
        const savedPage = body.data?.[0]?.data;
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

  return (
    <div className="">
      <h1>All Pages List</h1>
      <button
        type="button"
        onClick={() => route.push("/admin/page")}
        className="
        inline-flex items-center justify-center gap-2
        rounded-lg px-4 py-2.5
        bg-neutral-900 text-white
        hover:bg-neutral-700
        dark:bg-white dark:text-neutral-900
        dark:hover:bg-neutral-200
        border border-neutral-900 dark:border-white
        text-sm font-semibold
        shadow-sm
        transition-all duration-200
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-blue-500
        focus-visible:ring-offset-2
        dark:focus-visible:ring-offset-neutral-950
        active:scale-[0.98]
      "
      >
        <Plus size={18} strokeWidth={2.5} />
        <span>Create Page</span>
      </button>
    </div>
  );
}
