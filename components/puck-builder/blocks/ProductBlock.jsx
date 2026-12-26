"use client";

import { useEffect, useState } from "react";
import ProductSection from "../../products/ProductSection";

export default function ProductsBlock({
  title = "Our Collection",
  description = "Discover our exclusive jewellery collection.",
  background = "default",
  backdrop = "none",
  padding,
}) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getProductsAndCategories() {
      try {
        setLoading(true);
        setError(false);
        const res = await fetch("/api/product");
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        const result = await res.json();
        setProducts(result?.data || []);

        // category
        const res2 = await fetch("/api/category");
        if (!res2.ok) {
          throw new Error("Failed to fetch category");
        }
        const result2 = await res2.json();
        setCategories(result2?.data || []);
      } catch (err) {
        console.log(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    getProductsAndCategories();
  }, []);

  useEffect(() => {
    console.log("Updated Products:", products);
  }, [products]);

  const handleAddToCart = (product) => {
    console.log("Add to cart:", product);
  };

  const handleRequestPrice = (product) => {
    console.log("Request price:", product);
  };

  return (
    <div className="mx-auto my-3 py-5 w-full max-w-[1600px] px-5 md:px-10 bg-white shadow-2xl shadow-gray-500">
      {/* Section Heading */}
      {title && (
        <div className="mb-9">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl text-black">
            {title}
          </h2>
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[4/5] rounded-[22px] bg-neutral-200/60" />
              <div className="mt-5 h-3 w-20 rounded bg-neutral-200/60" />
              <div className="mt-3 h-6 w-40 rounded bg-neutral-200/60" />
              <div className="mt-5 h-12 rounded-full bg-neutral-200/60" />
            </div>
          ))}
        </div>
      ) : error ? (
        <p className="py-16 text-center text-sm text-neutral-500">
          Unable to load products. Please try again later.
        </p>
      ) : (
        <ProductSection
          products={products}
          categories={categories}
          onAddToCart={handleAddToCart}
          onRequestPrice={handleRequestPrice}
          description={description}
        />
      )}
    </div>
  );
}

export const Product = {
  fields: {
    title: {
      type: "text",
      label: "Section Title",
    },

    description: {
      type: "textarea",
      label: "Description",
    },
  },

  defaultProps: {
    title: "Our Collection",
    description: "Discover our exclusive jewellery collection.",
  },

  render: (props) => <ProductsBlock {...props} />,
};
