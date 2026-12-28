"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, FileText } from "lucide-react";
import Link from "next/link";

export default function AdminPage() {
  const [pages, setPages] = useState([]);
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
        setPages(body.data || []);
        console.log(body.data);
      } catch (err) {
        console.error("Page loading error:", err);
        setPages([]);
      } finally {
        setLoading(false);
      }
    }

    getPages();
  }, []);

  return (
    <div className="min-h-screen p-6 bg-white dark:bg-neutral-950">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
            All Pages
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Manage and edit your website pages.
          </p>
        </div>
        <Link href={"/admin/page"}>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 bg-neutral-900 text-white hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 border border-neutral-900 dark:border-white text-sm font-semibold shadow-sm transition-all active:scale-[0.98]"
          >
            <Plus size={18} strokeWidth={2.5} />
            Create Page
          </button>
        </Link>
      </div>

      {/* Pages Table */}
      <div className="overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
              <tr>
                <th className="px-6 py-4 font-semibold text-neutral-700 dark:text-neutral-300">
                  Page Title
                </th>
                <th className="px-6 py-4 font-semibold text-neutral-700 dark:text-neutral-300">
                  Slug
                </th>
                <th className="px-6 py-4 font-semibold text-neutral-700 dark:text-neutral-300">
                  Created At
                </th>
                <th className="px-6 py-4 font-semibold text-right text-neutral-700 dark:text-neutral-300">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {loading ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-12 text-center text-neutral-500"
                  >
                    Loading pages...
                  </td>
                </tr>
              ) : pages.length > 0 ? (
                pages.map((page) => {
                  return (
                    <tr
                      key={page._id}
                      className="hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800">
                            <FileText
                              size={18}
                              className="text-neutral-600 dark:text-neutral-300"
                            />
                          </div>

                          <span className="font-medium text-neutral-900 dark:text-white">
                            {page.title || "Untitled Page"}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-md bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 text-xs font-mono text-neutral-600 dark:text-neutral-300">
                          /{page.slug || ""}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-neutral-600 dark:text-neutral-400">
                        {page.createdAt
                          ? new Date(page.createdAt).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              },
                            )
                          : page.createdAt
                            ? new Date(page.createdAt).toLocaleDateString(
                                "en-IN",
                              )
                            : "—"}
                      </td>

                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => route.push(`/admin/page/${page.slug}`)}
                          className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 dark:border-neutral-700 px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                        >
                          <Pencil size={14} />
                          Edit Page
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-16 text-center">
                    <FileText
                      size={32}
                      className="mx-auto mb-3 text-neutral-400"
                    />
                    <p className="font-medium text-neutral-900 dark:text-white">
                      No pages found
                    </p>
                    <p className="mt-1 text-sm text-neutral-500">
                      Create your first page to get started.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Page Count */}
      {!loading && (
        <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400">
          Total pages: {pages.length}
        </p>
      )}
    </div>
  );
}
