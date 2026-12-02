"use client";

import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { useCart } from "@/components/cart-provider";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

export default function Storefront() {
  const { addToCart } = useCart();

  return (
    <main id="main-content" className="min-h-screen bg-white text-zinc-950">
      <section className="mx-auto max-w-[1440px] px-5 py-20 text-center md:px-10 md:py-28">
        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
          A Storefront Built on Vercel Shop
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-zinc-600 md:text-lg">
          Agent-ready commerce, powered by Shopify, Next, and Eve.
        </p>
      </section>

      <section
        id="products"
        className="mx-auto max-w-[1440px] px-5 pb-20 md:px-10"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">Products</h2>
          <Link
            href="#products"
            className="text-sm underline underline-offset-4 hover:text-zinc-500"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
          {products.map((product, index) => (
            <article key={product.slug}>
              <Link
                href={product.href}
                className="block overflow-hidden bg-zinc-100"
                aria-label={`View ${product.name}`}
              >
                <Image
                  src={product.image}
                  alt={`${product.name} product`}
                  width={800}
                  height={1000}
                  priority={index === 0}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="h-auto w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </Link>

              <div className="mt-3 flex flex-col gap-1">
                <h3 className="text-sm font-medium md:text-base">
                  <Link href={product.href} className="hover:underline">
                    {product.name}
                  </Link>
                </h3>
                <p className="text-sm text-zinc-600 md:text-base">
                  {formatPrice(product.price)}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    addToCart(product, product.color, product.defaultSize, 1)
                  }
                  className="mt-2 w-full border border-zinc-300 px-4 py-2 text-sm transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
