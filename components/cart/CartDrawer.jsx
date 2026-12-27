"use client";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "../ui/drawer";

import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  X,
  ShoppingCart,
} from "lucide-react";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

const getProductImage = (product) =>
  product.image_url ||
  product.imageUrl ||
  product.item_image ||
  product.product_image ||
  product.image ||
  "";

export default function CartDrawer({
  open,
  onOpenChange,
  cart = [],
  updateQuantity,
  removeFromCart,
  onCheckout,
}) {
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const subtotal = cart.reduce(
    (total, item) => total + Number(item.total_amount || 0) * item.quantity,
    0,
  );

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="mx-auto flex h-[90dvh] max-h-[850px] flex-col border-neutral-200 bg-white text-black sm:max-w-xl">
        {/* HEADER */}
        <DrawerHeader className="border-b border-neutral-200 px-6 pb-5 text-left">
          <div className="flex items-center justify-between">
            <div>
              <DrawerTitle className="flex items-center gap-2 text-xl font-semibold">
                <ShoppingBag size={21} />
                Shopping Cart
                <span className="text-sm font-normal text-neutral-500">
                  ({totalItems} items)
                </span>
              </DrawerTitle>

              <DrawerDescription className="mt-1 text-neutral-500">
                Your selected jewellery collection.
              </DrawerDescription>
            </div>

            <DrawerClose
              className="rounded-full border border-neutral-200 p-2 hover:bg-neutral-100"
              aria-label="Close cart"
            >
              <X size={18} />
            </DrawerClose>
          </div>
        </DrawerHeader>

        {/* CART PRODUCTS */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-5 rounded-full bg-neutral-100 p-6">
                <ShoppingCart size={35} className="text-neutral-400" />
              </div>

              <h3 className="text-lg font-semibold">Your cart is empty</h3>

              <p className="mt-2 max-w-xs text-sm text-neutral-500">
                Explore our exclusive jewellery collection and add something you
                love.
              </p>

              <button
                onClick={() => onOpenChange(false)}
                className="mt-6 rounded-full bg-black px-7 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {cart.map((product) => {
                const image = getProductImage(product);

                return (
                  <div
                    key={product._id}
                    className="flex gap-4 border-b border-neutral-200 pb-5"
                  >
                    {/* IMAGE */}
                    <div className="h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-neutral-100 sm:h-32 sm:w-28">
                      {image ? (
                        <img
                          src={image}
                          alt={product.item_name || "Jewellery"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs text-neutral-400">
                          No Image
                        </div>
                      )}
                    </div>

                    {/* PRODUCT DETAILS */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="line-clamp-2 text-sm font-semibold text-black">
                              {product.item_name}
                            </h3>

                            <p className="mt-1 text-xs text-neutral-500">
                              Design: {product.design_no || "N/A"}
                            </p>

                            {product.item_group_name && (
                              <p className="mt-1 text-xs text-neutral-500">
                                {product.item_group_name}
                              </p>
                            )}
                          </div>

                          {/* DELETE */}
                          <button
                            onClick={() => removeFromCart(product._id)}
                            aria-label="Remove product"
                            className="shrink-0 rounded-full p-2 text-neutral-400 transition hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>

                        <p className="mt-2 text-sm font-semibold">
                          {formatPrice(product.total_amount)}
                        </p>
                      </div>

                      {/* QUANTITY */}
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-neutral-300">
                          <button
                            onClick={() =>
                              updateQuantity(product._id, product.quantity - 1)
                            }
                            disabled={product.quantity <= 1}
                            aria-label="Decrease quantity"
                            className="p-2 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="min-w-8 text-center text-sm font-medium">
                            {product.quantity}
                          </span>

                          <button
                            onClick={() =>
                              updateQuantity(product._id, product.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="p-2"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <p className="text-sm font-semibold">
                          {formatPrice(
                            Number(product.total_amount || 0) *
                              product.quantity,
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* FOOTER */}
        {cart.length > 0 && (
          <div className="border-t border-neutral-200 bg-white px-6 pb-6 pt-5">
            <div className="mb-4 space-y-3">
              <div className="flex justify-between text-sm text-neutral-600">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="flex justify-between text-sm text-neutral-600">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between border-t border-neutral-200 pt-3 text-lg font-bold">
                <span>Total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
            </div>

            <DrawerFooter className="flex-row gap-3 p-0">
              <DrawerClose asChild>
                <button className="flex-1 rounded-full border border-black bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-neutral-100">
                  Continue Shopping
                </button>
              </DrawerClose>

              <button
                onClick={onCheckout}
                className="flex-1 rounded-full bg-black px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
              >
                Proceed to Checkout
              </button>
            </DrawerFooter>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}
