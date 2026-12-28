"use client";

import { useEffect, useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Plus,
  Minus,
  ShoppingBag,
  Trash2,
  Gem,
  Award,
  Truck,
  ShieldCheck,
  SlidersHorizontal,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import {
  addToCart,
  removeFromCart,
  getCart,
  updateCartQuantity,
} from "../../lib/cart/cart";

import CartDrawer from "../cart/CartDrawer";

// Format INR price
const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

// Get all product images
const getImages = (product) => {
  const images = [
    product?.photo,
    product?.icon_photo_url,
    ...(Array.isArray(product?.extra_photos) ? product.extra_photos : []),
  ];

  return [...new Set(images.filter(Boolean))];
};

// Accordion component
function DetailAccordion({ title, children, icon: Icon }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-t border-neutral-200 py-5">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <span className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-black">
          {Icon && <Icon size={18} className="text-black" />}
          {title}
        </span>

        {open ? (
          <ChevronUp size={18} className="text-black" />
        ) : (
          <ChevronDown size={18} className="text-neutral-500" />
        )}
      </button>

      {open && (
        <div className="pt-5 text-sm leading-7 text-neutral-600">
          {children}
        </div>
      )}
    </div>
  );
}

export default function ProductDetail({ productId, onAskExpert, onBuyNow }) {
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Fetch product
  useEffect(() => {
    if (!productId) return;

    async function getProductWithId() {
      try {
        setLoading(true);
        setError(false);
        setProduct(null);

        const res = await fetch(
          `/api/product/${encodeURIComponent(productId)}`,
        );

        if (!res.ok) {
          throw new Error("Product not found");
        }

        const body = await res.json();

        const productData = Array.isArray(body.data)
          ? body.data.find((item) => String(item.id) === String(productId)) ||
            (body.data.length === 1 ? body.data[0] : null)
          : body.data;

        if (!productData) {
          throw new Error("Product not found");
        }

        console.log("Product Data:", productData);

        setProduct(productData);
        setActiveImage(0);
        setQuantity(1);
      } catch (err) {
        console.log("Product fetching error:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    getProductWithId();
  }, [productId]);

  // Load cart
  useEffect(() => {
    setCart(getCart() || []);
  }, []);

  // Refresh cart
  const refreshCart = () => {
    setCart(getCart() || []);
  };

  // Loading state
  if (loading) {
    return (
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-7 px-4 py-12 sm:grid-cols-2 lg:px-10">
        <div className="animate-pulse">
          <div className="aspect-square rounded-[28px] bg-neutral-100" />
        </div>

        <div className="animate-pulse space-y-5">
          <div className="h-4 w-24 rounded bg-neutral-100" />
          <div className="h-10 w-3/4 rounded bg-neutral-100" />
          <div className="h-8 w-1/2 rounded bg-neutral-100" />
          <div className="h-24 rounded-2xl bg-neutral-100" />
          <div className="h-14 rounded-full bg-neutral-100" />
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 bg-white text-black">
        <Gem size={40} className="text-neutral-300" />

        <p className="text-sm text-neutral-500">
          Unable to load product. Please try again later.
        </p>

        <button
          onClick={() => window.location.reload()}
          className="rounded-full bg-black px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-neutral-800"
        >
          Retry
        </button>
      </div>
    );
  }

  // Product not found
  if (!product) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-white text-black">
        Product not found.
      </div>
    );
  }

  // Product images
  const images = getImages(product);

  // Cart
  const cartItem = cart.find((item) => item.id === product.id);

  const isInCart = Boolean(cartItem);

  // Product price
  const price = Number(product.total_amount || 0);

  // Image navigation
  const nextImage = () => {
    setActiveImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const previousImage = () => {
    setActiveImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  // Cart handlers
  const handleAddToCart = (product) => {
    addToCart(product, quantity);
    refreshCart();
  };

  const handleRemoveFromCart = (productId) => {
    removeFromCart(productId);
    refreshCart();
  };

  const handleUpdateQuantity = (productId, quantity) => {
    const updatedCart = updateCartQuantity(productId, quantity);
    setCart(updatedCart);
  };

  // Weight details
  const weightDetails = [
    { label: "Net Weight", value: product.net_weight },
    { label: "Gross Weight", value: product.gross_weight },
    { label: "Less Weight", value: product.less_weight },
  ].filter((item) => item.value != null && item.value !== "");

  // Price breakup
  const priceDetails = [
    { label: "Metal Value", value: product.total_metal_amount },
    { label: "Stone & Other Charges", value: product.other_item_amount },
  ].filter((item) => item.value != null && Number(item.value) !== 0);

  // Specifications
  const specifications = [
    { label: "Design Number", value: product.design_no },
    { label: "Category", value: product.item_group_name },
    { label: "Product Name", value: product.item_name },
    { label: "Purity", value: product.purity_name },
    {
      label: "Purity Percentage",
      value: product.purity ? `${product.purity}%` : null,
    },
    {
      label: "Gross Weight",
      value: product.gross_weight ? `${product.gross_weight} g` : null,
    },
    {
      label: "Less Weight",
      value: product.less_weight ? `${product.less_weight} g` : null,
    },
    {
      label: "Net Weight",
      value: product.net_weight ? `${product.net_weight} g` : null,
    },
    {
      label: "Metal Rate",
      value: product.metal_rate ? formatPrice(product.metal_rate) : null,
    },
  ].filter((item) => item.value != null && item.value !== "");

  return (
    <main className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-7 lg:px-10 lg:py-12">
        {/* PRODUCT LAYOUT */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          {/* LEFT: IMAGE GALLERY */}
          <div className="min-w-0">
            <div className="flex gap-3 sm:gap-5">
              {/* DESKTOP THUMBNAILS */}
              {images.length > 1 && (
                <div className="hidden max-h-[650px] w-[90px] shrink-0 flex-col gap-3 overflow-y-auto scrollbar-hide sm:flex">
                  {images.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      className={`aspect-square overflow-hidden rounded-xl border transition-all duration-300 ${
                        activeImage === index
                          ? "border-black ring-1 ring-black"
                          : "border-neutral-200 hover:border-black"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.item_name} ${index + 1}`}
                        className="h-full w-full bg-white object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* MAIN IMAGE */}
              <div className="relative min-w-0 flex-1">
                <div className="relative flex aspect-square max-h-[680px] items-center justify-center overflow-hidden rounded-[24px] border border-neutral-200 bg-white sm:aspect-[1.05/1]">
                  {images.length > 0 ? (
                    <img
                      src={images[activeImage]}
                      alt={product.item_name || "Product"}
                      className="h-full w-full object-contain p-5 sm:p-10"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-3 text-neutral-400">
                      <Gem size={45} />
                      <span className="text-sm">No product image</span>
                    </div>
                  )}

                  {/* SKU */}
                  {product.design_no && (
                    <span className="absolute left-5 top-5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-bold tracking-wider text-black">
                      {product.design_no}
                    </span>
                  )}

                  {/* IMAGE NAVIGATION */}
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={previousImage}
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white text-black shadow-sm transition hover:border-black hover:bg-black hover:text-white"
                      >
                        <ChevronLeft size={22} />
                      </button>

                      <button
                        type="button"
                        onClick={nextImage}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white text-black shadow-sm transition hover:border-black hover:bg-black hover:text-white"
                      >
                        <ChevronRight size={22} />
                      </button>

                      <span className="absolute bottom-5 left-5 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white">
                        {activeImage + 1} / {images.length}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* MOBILE THUMBNAILS */}
            {images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2 sm:hidden scrollbar-hide">
                {images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border transition ${
                      activeImage === index
                        ? "border-black ring-1 ring-black"
                        : "border-neutral-200 hover:border-black"
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full bg-white object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* TRUST FEATURES */}
            <div className="mt-6 grid grid-cols-3 divide-x divide-neutral-200 rounded-2xl border border-neutral-200 bg-white py-5">
              {[
                {
                  icon: Award,
                  label: product.purity_name || "Certified Purity",
                },
                {
                  icon: Truck,
                  label: "Insured Delivery",
                },
                {
                  icon: ShieldCheck,
                  label: "Quality Assured",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-2 px-2 text-center"
                >
                  <item.icon size={21} className="text-black" />

                  <span className="text-[9px] font-bold uppercase tracking-wider text-black sm:text-[11px]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: PRODUCT INFORMATION */}
          <div className="min-w-0">
            {/* CATEGORY + PURITY */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-black">
                {product.item_group_name || "JEWELLERY"}
              </span>

              {product.purity_name && (
                <span className="rounded-full bg-black px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  {product.purity_name}
                </span>
              )}
            </div>

            {/* PRODUCT NAME */}
            <h1 className="mt-5 font-serif text-4xl leading-tight tracking-tight text-black sm:text-5xl lg:text-6xl">
              {product.item_name || "Jewellery Product"}
            </h1>

            {product.design_no && (
              <p className="mt-4 text-xs font-medium tracking-[0.2em] text-neutral-500">
                SKU {product.design_no}
              </p>
            )}

            {/* PRICE */}
            <div className="mt-8 border-y border-neutral-200 py-7">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                  All-Inclusive Price
                </span>

                <span className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase text-black">
                  Transparent Breakup
                </span>
              </div>

              <p className="mt-3 font-serif text-4xl font-semibold text-black sm:text-5xl">
                {formatPrice(price)}
              </p>
            </div>

            {/* WEIGHT DETAILS */}
            {weightDetails.length > 0 && (
              <div className="mt-7 grid grid-cols-3 divide-x divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
                {weightDetails.map((item) => (
                  <div
                    key={item.label}
                    className="px-2 py-5 text-center sm:px-4"
                  >
                    <p className="text-[9px] font-bold uppercase tracking-wider text-neutral-500 sm:text-[11px]">
                      {item.label}
                    </p>

                    <p className="mt-3 font-serif text-base font-semibold text-black sm:text-xl">
                      {item.value} g
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* CUSTOMIZATION */}
            <div className="mt-7 flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="rounded-full border border-neutral-200 bg-white p-3">
                  <SlidersHorizontal size={19} className="text-black" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-black">
                    Need Customization?
                  </p>

                  <p className="mt-1 text-xs text-neutral-500">
                    Size, engraving or finish on demand
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onAskExpert?.(product)}
                className="shrink-0 rounded-full border border-black bg-white px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-black transition duration-300 hover:bg-black hover:text-white"
              >
                + Customize
              </button>
            </div>

            {/* QUANTITY AND CART */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              {/* QUANTITY SELECTOR */}
              <div className="flex h-[58px] shrink-0 items-center justify-between rounded-full border border-neutral-200 bg-white px-4 sm:w-[145px]">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="p-2 text-black transition hover:text-neutral-400 disabled:opacity-30"
                >
                  <Minus size={17} />
                </button>

                <span className="font-semibold text-black">
                  {isInCart ? cartItem?.quantity : quantity}
                </span>

                <button
                  type="button"
                  onClick={() => setQuantity((prev) => prev + 1)}
                  aria-label="Increase quantity"
                  className="p-2 text-black transition hover:text-neutral-400"
                >
                  <Plus size={17} />
                </button>
              </div>

              {/* ADD / REMOVE CART */}
              {isInCart ? (
                <button
                  type="button"
                  onClick={() => handleRemoveFromCart(product.id)}
                  className="flex h-[58px] flex-1 items-center justify-center gap-2 rounded-full border border-black bg-white px-4 text-sm font-bold uppercase tracking-wider text-black transition duration-300 hover:bg-black hover:text-white"
                >
                  <Trash2 size={18} />
                  Remove from Bag
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleAddToCart(product)}
                  className="flex h-[58px] flex-1 items-center justify-center gap-2 rounded-full border border-black bg-black px-4 text-sm font-bold uppercase tracking-wider text-white transition duration-300 hover:bg-white hover:text-black"
                >
                  <ShoppingBag size={19} />
                  Add to Bag · {formatPrice(price * quantity)}
                </button>
              )}
            </div>

            {/* BUY NOW + ASK EXPERT */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onBuyNow?.(product, quantity)}
                className="flex h-[58px] items-center justify-center rounded-full border border-black bg-black px-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition duration-300 hover:bg-white hover:text-black"
              >
                Buy Now & Checkout
              </button>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="relative flex h-[58px] items-center justify-center gap-2 rounded-full border border-black bg-white px-5 text-sm font-semibold text-black transition duration-300 hover:bg-black hover:text-white"
              >
                <ShoppingBag size={19} />
                View Bag
              </button>

              <button
                type="button"
                onClick={() => onAskExpert?.(product)}
                className="flex h-[58px] items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-4 text-xs font-bold uppercase tracking-[0.14em] text-black transition duration-300 hover:border-black hover:bg-black hover:text-white sm:col-span-2"
              >
                <MessageCircle size={17} />
                Ask an Expert
              </button>
            </div>

            {/* PRICE BREAKUP */}
            {priceDetails.length > 0 && (
              <DetailAccordion title="Price Breakup" icon={Sparkles}>
                <div className="space-y-4">
                  {priceDetails.map((item) => (
                    <div
                      key={item.label}
                      className="flex justify-between gap-3"
                    >
                      <span>{item.label}</span>

                      <span className="font-semibold text-black">
                        {formatPrice(item.value)}
                      </span>
                    </div>
                  ))}

                  <div className="flex justify-between border-t border-neutral-200 pt-4 font-bold text-black">
                    <span>Grand Total</span>
                    <span>{formatPrice(price)}</span>
                  </div>
                </div>
              </DetailAccordion>
            )}

            {/* STONE & COMPONENT DETAILS */}
            {Array.isArray(product.less_weight_item) &&
              product.less_weight_item.length > 0 && (
                <DetailAccordion title="Stone & Component Details" icon={Gem}>
                  <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-neutral-200 bg-neutral-50 text-[10px] uppercase text-neutral-500">
                          <th className="p-3">Component</th>
                          <th className="p-3">Pcs</th>
                          <th className="p-3">Weight</th>
                          <th className="p-3">Amount</th>
                        </tr>
                      </thead>

                      <tbody>
                        {product.less_weight_item.map((item, index) => (
                          <tr
                            key={index}
                            className="border-b border-neutral-100 last:border-0"
                          >
                            <td className="p-3 font-semibold text-black">
                              {item.item_name}
                            </td>

                            <td className="p-3">{item.pcs ?? "-"}</td>

                            <td className="p-3">
                              {item.weight != null ? `${item.weight} g` : "-"}
                            </td>

                            <td className="p-3">
                              {item.total_amount != null
                                ? formatPrice(item.total_amount)
                                : "-"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </DetailAccordion>
              )}

            {/* SPECIFICATIONS */}
            {specifications.length > 0 && (
              <DetailAccordion title="Specifications & Attributes" icon={Award}>
                <div className="grid grid-cols-2 gap-5">
                  {specifications.map((item) => (
                    <div key={item.label}>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                        {item.label}
                      </p>

                      <p className="mt-2 font-medium text-black">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </DetailAccordion>
            )}
          </div>
        </div>
      </div>

      {/* CART DRAWER */}
      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        cart={cart}
        updateQuantity={handleUpdateQuantity}
        removeFromCart={handleRemoveFromCart}
        onCheckout={() => {
          console.log("Checkout:", cart);
        }}
      />
    </main>
  );
}
