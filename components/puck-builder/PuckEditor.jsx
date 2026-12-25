"use client";

import { Puck } from "@puckeditor/core";
import { puckConfig } from "./puck.config";
import { Suspense } from "react";
import conf from "./config";
import { initialData } from "./initial-data";

// const initialData = {
//   root: {
//     props: {
//       title: "Jewellery Website",
//     },
//   },
//   content: [],
// };

function Editor({ pageData = undefined }) {
  const handlePublish = async (data) => {
    console.log("Puck page data:", data);

    // Next step: save this data to MongoDB.
  };
  const page = pageData ? pageData : initialData;
  return (
    <div className="min-h-screen">
      <Puck config={conf} data={page} onPublish={handlePublish} />
    </div>
  );
}

export default function PuckEditor({ pageData = undefined }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          Loading page builder...
        </div>
      }
    >
      <Editor pageData={pageData} />
    </Suspense>
  );
}
