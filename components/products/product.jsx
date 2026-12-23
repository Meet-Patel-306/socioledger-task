"use client";
import { ProductCard } from "./productCard";
import { useEffect, useState } from "react";
export default function Product() {
  const [data, setData] = useState([]);
  useEffect(() => {
    async function getProductData() {
      const res = await fetch("/api/product");
      const resdata = await res.json();
      // console.log("res", resdata);
      setData(() => resdata.data);
    }
    getProductData();
  }, []);
  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4 mx-5">
        {data?.length > 0 ? (
          data.map((product) => (
            <ProductCard
              key={product.id || product.design_no}
              PRODUCT_CARD={product}
            />
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-muted-foreground">
            No products found.
          </div>
        )}
      </div>
    </>
  );
}
