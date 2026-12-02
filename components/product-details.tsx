"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/products";
import { useCart } from "@/components/cart-provider";

type ProductDetailsProps = {
  product: Product;
  initialSize: string;
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

const colorSwatches: Record<string, string> = {
  Black: "#171717",
  Blue: "#2563eb",
  Orange: "#f97316",
  Purple: "#a855f7",
  Red: "#dc2626",
  White: "#ffffff",
};

export default function ProductDetails({
  product,
  initialSize,
}: ProductDetailsProps) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(initialSize);
  const [quantity, setQuantity] = useState(1);
  const [shopPayMessage, setShopPayMessage] = useState("");

  function updateQuantity(nextQuantity: number) {
    if (Number.isInteger(nextQuantity) && nextQuantity >= 1) {
      setQuantity(nextQuantity);
    }
  }

  return (
    <main className="mx-auto grid min-h-[calc(100vh-9rem)] max-w-[1440px] grid-cols-1 gap-8 px-5 py-8 md:grid-cols-2 md:gap-16 md:px-10 md:py-12">
      <div className="bg-zinc-100">
        <Image
          src={product.image}
          alt={product.name}
          width={1000}
          height={1250}
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="h-auto w-full object-cover"
        />
      </div>

      <section className="max-w-xl py-2 md:py-8">
        <p className="text-sm text-zinc-500">Vercel Shop / Products</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
          {product.name}
        </h1>
        <p className="mt-3 text-lg">{formatPrice(product.price)}</p>

        <div className="mt-8">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium">Color:</span>
            <span>{product.color}</span>
          </div>
          <span
            aria-hidden="true"
            className="mt-3 block h-7 w-7 rounded-full border border-zinc-300"
            style={{ backgroundColor: colorSwatches[product.color] ?? "#e4e4e7" }}
          />
        </div>

        <fieldset className="mt-7">
          <legend className="mb-3 text-sm font-medium">
            Size: {selectedSize}
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                aria-pressed={selectedSize === size}
                onClick={() => setSelectedSize(size)}
                className={`min-w-12 border px-4 py-2 text-sm transition-colors ${
                  selectedSize === size
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-300 hover:border-zinc-950"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-7">
          <label htmlFor="product-quantity" className="mb-3 block text-sm font-medium">
            Quantity
          </label>
          <div className="flex h-11 w-36 items-center justify-between border border-zinc-300">
            <button
              type="button"
              onClick={() => updateQuantity(quantity - 1)}
              disabled={quantity === 1}
              aria-label="Decrease quantity"
              className="h-full px-4 text-lg disabled:cursor-not-allowed disabled:text-zinc-300"
            >
              −
            </button>
            <input
              id="product-quantity"
              type="number"
              min="1"
              step="1"
              value={quantity}
              onChange={(event) => updateQuantity(Number(event.target.value))}
              className="w-12 border-0 bg-transparent text-center text-sm outline-none"
            />
            <button
              type="button"
              onClick={() => updateQuantity(quantity + 1)}
              aria-label="Increase quantity"
              className="h-full px-4 text-lg"
            >
              +
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            addToCart(product, product.color, selectedSize, quantity)
          }
          className="mt-8 w-full border border-zinc-950 px-5 py-3 text-sm font-medium transition-colors hover:bg-zinc-950 hover:text-white"
        >
          Add to Cart
        </button>
        <button
          type="button"
          onClick={() =>
            setShopPayMessage(
              "Shop Pay is a demo. Connect a payment provider to complete purchases.",
            )
          }
          className="mt-3 w-full rounded-md bg-[#5a31f4] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4826cf]"
        >
          Buy with Shop Pay
        </button>
        {shopPayMessage && (
          <p role="status" className="mt-3 text-sm text-zinc-600">
            {shopPayMessage}
          </p>
        )}

        <div className="mt-8 border-t border-zinc-200 pt-6">
          <h2 className="text-sm font-semibold">Product details</h2>
          <p className="mt-3 text-sm leading-6 text-zinc-600">
            {product.description}
          </p>
        </div>
      </section>
    </main>
  );
}
