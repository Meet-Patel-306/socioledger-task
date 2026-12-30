"use client";

import { useMemo, useState, useEffect } from "react";
import { Search, ArrowUpDown, ChevronDown, X, ShoppingBag } from "lucide-react";

import CartDrawer from "../cart/CartDrawer";

import {
  getCart,
  addToCart,
  removeFromCart,
  updateCartQuantity,
} from "../../lib/cart/cart";

import ProductGrid from "./ProductGrid";

export default function ProductSection({
  products = [],
  categories = [],
  description = "Discover our exclusive jewellery collection, crafted for everyday elegance and special occasions.",
  whatsapp_name = "LUMIERE JEWELS",
  whatsapp_no = "987654321",
}) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Normalize category objects and strings
  const normalizedCategories = useMemo(() => {
    return categories.map((category) => ({
      id: String(category.id),
      name: typeof category === "object" ? category.name : String(category),
    }));
  }, [categories]);

  // Search, category filter and sorting
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filtering
    if (activeCategory !== "all") {
      const selectedCategory = normalizedCategories.find(
        (category) => category.id === activeCategory,
      );

      if (selectedCategory) {
        result = result.filter((product) => {
          const productCategory = String(
            product.item_group_name || "",
          ).toLowerCase();

          return productCategory === selectedCategory.name.toLowerCase();
        });
      }
    }

    // Search
    const searchValue = search.trim().toLowerCase();

    if (searchValue) {
      result = result.filter((product) => {
        return (
          String(product.item_name || "")
            .toLowerCase()
            .includes(searchValue) ||
          String(product.design_no || "")
            .toLowerCase()
            .includes(searchValue) ||
          String(product.item_group_name || "")
            .toLowerCase()
            .includes(searchValue)
        );
      });
    }

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort(
          (a, b) => Number(a.total_amount || 0) - Number(b.total_amount || 0),
        );
        break;

      case "price-high":
        result.sort(
          (a, b) => Number(b.total_amount || 0) - Number(a.total_amount || 0),
        );
        break;

      case "name":
        result.sort((a, b) =>
          String(a.item_name || "").localeCompare(String(b.item_name || "")),
        );
        break;

      default:
        break;
    }

    return result;
  }, [products, normalizedCategories, activeCategory, search, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("all");
    setSortBy("name");
  };

  // On req price
  const handleOnReqPrice = (product, whatsapp_name, whatsapp_no) => {
    let msg = `Hi ${whatsapp_name}, I like to khow below product price\n`;
    msg += `Product Name : ${product.item_name}\n`;
    msg += `Product Design No : ${product.design_no}\n`;
    msg += `Net Weight : ${product.net_weight}`;
    const url = `https://wa.me/91${whatsapp_no}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  // On check-out
  // const handleOnCheckout = (cart,whatsapp_name, whatsapp_no)=>{
  //   let msg = `Hi ${whatsapp_name}, I like to buy below product.\n`;
  //   for(item in cart){
  //     msh
  //   }
  // }

  // Load cart from localStorage
  useEffect(() => {
    setCart(getCart());
  }, []);

  // Add product
  const handleAddToCart = (product) => {
    const updatedCart = addToCart(product);

    setCart(updatedCart);
    setCartOpen(true);
  };

  // Remove product
  const handleRemoveFromCart = (productId) => {
    const updatedCart = removeFromCart(productId);
    setCart(updatedCart);
  };

  // Update quantity
  const handleUpdateQuantity = (productId, quantity) => {
    const updatedCart = updateCartQuantity(productId, quantity);
    setCart(updatedCart);
  };

  // Total quantity
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const hasActiveFilters =
    search !== "" || activeCategory !== "all" || sortBy !== "featured";

  return (
    <section className="w-full bg-white text-black">
      {/* TOOLBAR */}
      <div className="mb-10 space-y-7">
        {/* DESCRIPTION + SEARCH + SORT */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl text-sm leading-7 text-neutral-600 sm:text-base">
            {description}
          </p>

          <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
            {/* Cart */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative flex h-13 items-center justify-center gap-2 rounded-full border border-neutral-300 bg-black px-5 text-sm font-semibold text-white hover:bg-white hover:text-black"
            >
              <ShoppingBag size={19} />
              Cart
              {cartCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-xs text-white">
                  {cartCount}
                </span>
              )}
            </button>
            {/* SEARCH */}
            <div className="relative flex h-13 min-w-0 items-center rounded-full border border-neutral-300 bg-white px-5 focus-within:border-black sm:w-[260px]">
              <Search size={19} className="shrink-0 text-neutral-500" />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search design no or name"
                aria-label="Search products"
                className="h-full w-full bg-transparent pl-3 text-sm text-black outline-none placeholder:text-neutral-400"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="text-neutral-500 hover:text-black"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            {/* SORT */}
            <div className="relative flex h-13 items-center rounded-full border border-neutral-300 bg-white px-5 hover:border-black sm:w-[250px]">
              <ArrowUpDown size={18} className="shrink-0 text-neutral-500" />

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="h-full w-full cursor-pointer appearance-none bg-transparent pl-4 pr-6 text-sm font-medium text-black outline-none"
              >
                <option value="name">Name: A to Z</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>

              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-5 text-black"
              />
            </div>
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            aria-pressed={activeCategory === "all"}
            className={`
              shrink-0 rounded-full border px-5 py-3
              text-[11px] font-bold uppercase tracking-wide
              transition-all duration-200 sm:text-xs
              ${
                activeCategory === "all"
                  ? "border-black bg-black text-white"
                  : "border-neutral-300 bg-white text-neutral-700 hover:border-black hover:bg-black hover:text-white"
              }
            `}
          >
            All Categories
          </button>

          {normalizedCategories.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={isActive}
                className={`
                  shrink-0 rounded-full border px-5 py-3
                  text-[11px] font-bold uppercase tracking-wide
                  transition-all duration-200 sm:text-xs
                  ${
                    isActive
                      ? "border-black bg-black text-white"
                      : "border-neutral-300 bg-white text-neutral-700 hover:border-black hover:bg-black hover:text-white"
                  }
                `}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        {/* RESULTS INFO */}
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
            Showing{" "}
            <span className="font-bold text-black">
              {filteredProducts.length}
            </span>{" "}
            of <span className="font-bold text-black">{products.length}</span>{" "}
            products
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="flex items-center gap-1.5 text-xs font-semibold text-black underline underline-offset-4 hover:text-neutral-500"
            >
              <X size={14} />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* PRODUCT GRID */}
      <ProductGrid
        products={filteredProducts}
        onAddToCart={handleAddToCart}
        onRequestPrice={handleOnReqPrice}
        whatsapp_name={whatsapp_name}
        whatsapp_no={whatsapp_no}
      />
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
    </section>
  );
}
