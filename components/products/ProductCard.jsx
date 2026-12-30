"use client";

import { useMemo, useState } from "react";

import {
  Image as ImageIcon,
  ZoomIn,
  ShoppingBag,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";

import { Button } from "../ui/button";

// function formatPrice(value) {
//   const amount = Number(value || 0);

//   if (!amount) return null;

//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   }).format(amount);
// }

function parseAttributes(attributes) {
  if (!attributes) return {};

  try {
    return typeof attributes === "string" ? JSON.parse(attributes) : attributes;
  } catch {
    return {};
  }
}

function formatWeight(value) {
  return `${Number(value || 0).toFixed(3)}g`;
}

export default function ProductCard({
  product,
  onAddToCart,
  onRequestPrice,
  whatsapp_name,
  whatsapp_no,
}) {
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const images = useMemo(
    () => [
      ...new Set(
        [product.photo, ...(product.extra_photos || [])].filter(Boolean),
      ),
    ],
    [product.photo, product.extra_photos],
  );

  const attributes = parseAttributes(product.attributes);

  const hasPrice =
    product.total_amount !== null &&
    product.total_amount !== undefined &&
    product.total_amount !== "" &&
    product.total_amount !== 0;

  const price = hasPrice
    ? `${Number(product.total_amount).toLocaleString("en-IN")} INR`
    : null;

  const changeImage = (direction) => {
    setActiveImage(
      (current) => (current + direction + images.length) % images.length,
    );
  };

  return (
    <>
      <article
        className="
        group flex h-full min-w-0 flex-col
        overflow-hidden bg-transparent
      "
      >
        {/* IMAGE SECTION */}
        <div
          className="
          relative aspect-[4/5] w-full shrink-0
          overflow-hidden rounded-[22px]
          border border-neutral-200 bg-neutral-100
        "
        >
          <a href={`/product/${product.id}`}>
            {product.photo ? (
              <img
                src={product.photo}
                alt={product.item_name || "Jewellery"}
                loading="lazy"
                className="
                h-full w-full object-contain bg-gray-200
                transition-transform duration-700
                group-hover:scale-105 border-2 rounded-2xl border-gray-200
              "
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <ImageIcon className="h-12 w-12 text-neutral-300" />
              </div>
            )}

            {/* DESIGN NUMBER + PURITY */}
            <div className="absolute left-3 top-3 flex gap-2">
              <span
                className="
              rounded-full bg-white px-3 py-1.5
              text-[10px] font-bold uppercase tracking-wider
              text-black shadow-sm
            "
              >
                {product.design_no}
              </span>

              {product.purity_name && (
                <span
                  className="
                rounded-full bg-black px-3 py-1.5
                text-[10px] font-bold uppercase tracking-wider
                text-white
              "
                >
                  {product.purity_name}
                </span>
              )}
            </div>
          </a>

          {/* IMAGE COUNT */}
          {images.length > 1 && (
            <div
              className="
              absolute bottom-3 left-3
              flex items-center gap-1.5
              rounded-full bg-white px-3 py-1.5
              text-xs font-medium text-black shadow-sm
            "
            >
              <ImageIcon size={14} />
              {images.length}
            </div>
          )}

          {/* ZOOM */}
          <button
            type="button"
            aria-label="Zoom product image"
            onClick={() => {
              setActiveImage(0);
              setIsZoomOpen(true);
            }}
            className="
              absolute bottom-3 right-3
              flex h-11 w-11 items-center justify-center
              rounded-full bg-white text-black shadow-md
              transition-all hover:scale-110 hover:bg-black
              hover:text-white
            "
          >
            <ZoomIn size={19} />
          </button>
        </div>

        {/* PRODUCT DETAILS */}

        <div className="flex flex-1 flex-col px-1 pt-5">
          <a href={`/product/${product.id}`}>
            {/* CATEGORY */}
            <p
              className="
            min-h-4 text-[10px] font-bold uppercase
            tracking-[0.2em] text-neutral-500
          "
            >
              {product.item_group_name || "JEWELLERY"}
            </p>

            {/* NAME - FIXED HEIGHT */}
            <h3
              className="
            mt-2 line-clamp-2 min-h-[56px]
            font-serif text-[23px] leading-7
            text-black
          "
            >
              {product.item_name}
            </h3>
            {/* PRICE AND WEIGHT - FIXED HEIGHT */}
            <div
              className="
            mt-3 flex min-h-[76px]
            justify-between gap-2
            border-t border-neutral-100 pt-4
          "
            >
              <div className="min-w-0">
                {hasPrice ? (
                  <p
                    className="
                  truncate text-[21px] font-semibold
                  tracking-tight text-black
                "
                  >
                    {price}
                  </p>
                ) : (
                  <p
                    className="
                  pt-1 text-xs font-bold uppercase
                  tracking-wide text-black
                "
                  >
                    Price on Request
                  </p>
                )}

                <p className="mt-2 text-xs text-neutral-500">
                  Gross: {formatWeight(product.gross_weight)}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-sm font-medium text-black">
                  {formatWeight(product.net_weight)} Net
                </p>

                <p className="mt-2 max-w-[110px] truncate text-xs text-neutral-500">
                  {product.less_weight_item
                    ?.map((item) => item.item_name)
                    .join(", ") || ""}
                </p>
              </div>
            </div>

            {/* ATTRIBUTES - FIXED HEIGHT */}
            <div className="mt-2 min-h-[34px]">
              <div className="flex flex-wrap gap-2">
                {Object.entries(attributes).map(([key, value]) => (
                  <span
                    key={key}
                    className="
                    rounded-full border border-neutral-200
                    bg-white px-3 py-1
                    text-[10px] font-medium text-neutral-700
                  "
                  >
                    <span className="capitalize">
                      {key.replaceAll("_", " ")}:
                    </span>{" "}
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </a>

          {/* BUTTON - ALWAYS AT BOTTOM */}
          <div className="mt-auto pt-5">
            {hasPrice ? (
              <Button
                onClick={() => onAddToCart?.(product)}
                className="
                  h-12 w-full rounded-full
                  bg-black text-xs font-bold
                  uppercase tracking-[0.13em] text-white
                  transition-all hover:bg-neutral-800
                "
              >
                <ShoppingBag size={16} />
                Add to Cart
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() =>
                  onRequestPrice?.(
                    product,
                    (whatsapp_name = whatsapp_name),
                    (whatsapp_no = whatsapp_no),
                  )
                }
                className="
                  h-12 w-full rounded-full
                  border border-black bg-white
                  text-xs font-bold uppercase
                  tracking-[0.13em] text-black
                  transition-all hover:bg-black
                  hover:text-white
                "
              >
                <MessageCircle size={16} />
                Request Price
              </Button>
            )}
          </div>
        </div>
      </article>

      {/* IMAGE GALLERY */}
      <Dialog open={isZoomOpen} onOpenChange={setIsZoomOpen}>
        <DialogContent
          className="
          max-w-4xl border-0 bg-white p-3
          sm:rounded-2xl
        "
        >
          <DialogTitle className="sr-only">
            {product.item_name} Gallery
          </DialogTitle>

          <div
            className="
            relative flex min-h-[350px]
            items-center justify-center
            bg-neutral-100 sm:min-h-[600px]
          "
          >
            {images[activeImage] && (
              <img
                src={images[activeImage]}
                alt={product.item_name}
                className="
                  max-h-[75vh] max-w-full
                  object-contain
                "
              />
            )}

            {images.length > 1 && (
              <>
                <button
                  onClick={() => changeImage(-1)}
                  aria-label="Previous image"
                  className="
                    absolute left-3 flex h-10 w-10
                    items-center justify-center rounded-full
                    bg-white text-black shadow-md
                  "
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  onClick={() => changeImage(1)}
                  aria-label="Next image"
                  className="
                    absolute right-3 flex h-10 w-10
                    items-center justify-center rounded-full
                    bg-white text-black shadow-md
                  "
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          <p className="py-2 text-center text-xs text-neutral-500">
            {activeImage + 1} / {images.length}
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
