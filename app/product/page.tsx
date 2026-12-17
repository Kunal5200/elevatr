import type { Metadata } from "next";
import { Suspense } from "react";
import ProductLayout from "@/components/layouts/product";

export const metadata: Metadata = {
  title: "Product - elevatr.in",
  description: "Discover Elevatr product features and innovations.",
};

export default function ProductPage() {
  return (
    <Suspense fallback={null}>
      <ProductLayout />
    </Suspense>
  );
}
