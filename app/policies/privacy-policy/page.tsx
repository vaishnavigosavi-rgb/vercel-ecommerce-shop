import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Vercel Shop",
  description: "How the Vercel Shop demo handles information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-[900px] flex-1 px-5 py-12 md:px-10 md:py-16"
    >
      <Link
        href="/"
        className="text-sm text-zinc-600 underline underline-offset-4 hover:text-zinc-950"
      >
        Back to shop
      </Link>

      <article className="mt-8">
        <p className="text-sm font-medium text-zinc-500">Vercel Shop demo</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-6 leading-7 text-zinc-600">
          This page explains how this demonstration storefront handles
          information. It describes the current demo only and is not a
          substitute for a policy prepared for a live business.
        </p>

        <div className="mt-10 space-y-8">
          <section>
            <h2 className="text-lg font-semibold">Information this demo uses</h2>
            <p className="mt-2 leading-7 text-zinc-600">
              The product search filters the product catalogue in your browser.
              Search terms are not submitted to a search service by this demo.
              The storefront does not provide customer accounts or collect
              information through an order form.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">Cart and browser storage</h2>
            <p className="mt-2 leading-7 text-zinc-600">
              Your cart contents, including product, size, color, and quantity,
              are saved in your browser&apos;s local storage so the cart remains
              available when you return. You can remove items in the cart or
              clear this site&apos;s stored data in your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">Orders and payments</h2>
            <p className="mt-2 leading-7 text-zinc-600">
              Checkout and Shop Pay buttons on this demo do not submit an order
              or process a payment. Do not enter payment details on this site.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">Hosting and third parties</h2>
            <p className="mt-2 leading-7 text-zinc-600">
              The hosting provider may process technical request information,
              such as browser and connection data, to operate and protect the
              website. Its handling of that information is governed by the
              provider&apos;s own privacy terms. This demo does not currently
              include analytics or advertising integrations.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">Changes and live use</h2>
            <p className="mt-2 leading-7 text-zinc-600">
              This notice may be updated as the demo changes. Before using this
              storefront for a real business, replace it with a policy that
              reflects your actual data practices and provides your business
              contact details.
            </p>
          </section>
        </div>

        <Link
          href="/"
          className="mt-10 inline-flex border border-zinc-300 px-5 py-3 text-sm font-medium hover:border-zinc-950"
        >
          Continue shopping
        </Link>
      </article>
    </main>
  );
}
