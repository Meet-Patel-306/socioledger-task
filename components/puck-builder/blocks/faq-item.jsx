"use client";

import { memo, useRef, useEffect } from "react";
import { Plus } from "lucide-react";
import { registerOverlayPortal } from "@puckeditor/core";

const FAQItemImpl = ({ question, answer }) => {
  const itemRef = useRef(null);

  useEffect(() => {
    return registerOverlayPortal(itemRef.current);
  }, []);

  return (
    <details
      className="
        group border-b
        border-current/15
        first:border-t
      "
    >
      <summary
        ref={itemRef}
        className="
          flex cursor-pointer list-none
          items-center justify-between gap-5
          py-7 text-xl font-bold
          tracking-[-0.015em]
          marker:hidden
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-current
          [&::-webkit-details-marker]:hidden
        "
      >
        {question}

        <Plus
          className="
            h-5 w-5 shrink-0
            transition-transform duration-200
            group-open:rotate-45
            motion-reduce:transition-none
          "
          aria-hidden="true"
        />
      </summary>

      <div
        className="
          max-w-[40rem]
          pb-[var(--site-space-5)]
          leading-[1.6]
          text-current/70
          [text-wrap:pretty]
        "
      >
        {answer}
      </div>
    </details>
  );
};

const FAQItem = memo(FAQItemImpl);

export default FAQItem;
