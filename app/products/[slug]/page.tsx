import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetails from "@/components/product-details";
import { products } from "@/data/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default function ProductPage(props: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto min-h-[calc(100vh-9rem)] max-w-[1440px] px-5 py-8 md:px-10 md:py-12" />
      }
    >
      <ProductPageContent {...props} />
    </Suspense>
  );
}

async function ProductPageContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <ProductDetails product={product} initialSize={product.defaultSize} />
  );
}
