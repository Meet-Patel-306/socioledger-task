"use client";

import ProductCard from "./ProductCard";

export default function ProductGrid({
  products = [],
  onAddToCart,
  onRequestPrice,
  whatsapp_name,
  whatsapp_no,
}) {
  if (!products.length) {
    return (
      <div className="py-24 text-center">
        <h2 className="font-serif text-2xl text-black">No Products Found</h2>
        <p className="mt-2 text-sm text-neutral-500">
          Explore our collection again later.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch auto-rows-fr gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 bg-transparent">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onRequestPrice={onRequestPrice}
          whatsapp_name={whatsapp_name}
          whatsapp_no={whatsapp_no}
        />
      ))}
    </div>
  );
}
