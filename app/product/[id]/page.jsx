import { Suspense } from "react";
import ProductDetail from "../../../components/products/ProductDetail";

export default function Pages({ params }) {
  return (
    <Suspense fallback={<div>Loading page...</div>}>
      <ProductDetailsPage params={params} />
    </Suspense>
  );
}

async function ProductDetailsPage({ params }) {
  const { id } = await params;
  return (
    <Suspense fallback={<h1>Loading product...</h1>}>
      <ProductDetail productId={id} />
    </Suspense>
  );
}
