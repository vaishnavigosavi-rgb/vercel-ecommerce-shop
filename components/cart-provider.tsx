"use client";

import Image from "next/image";
import Link from "next/link";
import {
  createContext,
  FormEvent,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { products, type Product } from "@/data/products";
import {
  CartLine,
  getCartSnapshot,
  subscribeToCart,
  updateCart,
} from "@/lib/cart-store";

type CartContextValue = {
  addToCart: (
    product: Product,
    color: string,
    size: string,
    quantity: number,
  ) => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const EMPTY_CART: CartLine[] = [];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider.");
  }
  return context;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    () => EMPTY_CART,
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountMessage, setDiscountMessage] = useState("");
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const itemCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );
  const subtotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart],
  );
  const discount = discountApplied ? subtotal * 0.1 : 0;
  const estimatedTotal = subtotal - discount;
  const normalizedSearchTerm = searchTerm.trim().toLowerCase();
  const searchResults = useMemo(
    () =>
      products.filter((product) =>
        `${product.name} ${product.color} ${product.description}`
          .toLowerCase()
          .includes(normalizedSearchTerm),
      ),
    [normalizedSearchTerm],
  );

  useEffect(() => {
    if (!cartOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCartOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [cartOpen]);

  useEffect(() => {
    if (!searchOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    searchInputRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchOpen]);

  const addToCart = useCallback((
    product: Product,
    color: string,
    size: string,
    quantity: number,
  ) => {
    const id = `${product.slug}:${color}:${size}`;
    updateCart((currentCart) => {
      const existingLine = currentCart.find((item) => item.id === id);
      if (existingLine) {
        return currentCart.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [
        ...currentCart,
        {
          id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.image,
          color,
          size,
          quantity,
        },
      ];
    });

    setCheckoutMessage("");
    setCartOpen(true);
  }, []);

  function changeQuantity(id: string, quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 1) {
      return;
    }

    updateCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id ? { ...item, quantity } : item,
      ),
    );
    setCheckoutMessage("");
  }

  function adjustQuantity(id: string, amount: number) {
    const item = cart.find((line) => line.id === id);
    if (item) {
      changeQuantity(id, Math.max(1, item.quantity + amount));
    }
  }

  function removeFromCart(id: string) {
    updateCart((currentCart) => currentCart.filter((item) => item.id !== id));
    setCheckoutMessage("");
  }

  function applyDiscount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (discountCode.trim().toUpperCase() === "SAVE10") {
      setDiscountApplied(true);
      setDiscountMessage("Demo code applied: 10% off.");
    } else {
      setDiscountApplied(false);
      setDiscountMessage("That code is not valid. Try SAVE10 for the demo.");
    }
  }

  const contextValue = useMemo(() => ({ addToCart }), [addToCart]);

  return (
    <CartContext.Provider value={contextValue}>
      <header>
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              Vercel Shop
            </Link>
            <nav>
              <Link
                href="/#products"
                className="text-sm hover:text-zinc-500"
              >
                Shop
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                setSearchOpen(true);
              }}
              className="flex items-center gap-2 text-sm hover:text-zinc-500"
              aria-label="Search"
              aria-expanded={searchOpen}
              aria-controls="search-dialog"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                className="h-5 w-5"
              >
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.2 4.2" />
              </svg>
              Search
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-2 text-sm hover:text-zinc-500"
              aria-label={
                itemCount > 0
                  ? `Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`
                  : "Cart"
              }
              aria-expanded={cartOpen}
              aria-controls="cart-drawer"
            >
              <span className="relative">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L22 8H6" />
                  <circle cx="10" cy="20" r="1" />
                  <circle cx="18" cy="20" r="1" />
                </svg>
                {itemCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-zinc-950 px-1 text-[10px] text-white">
                    {itemCount}
                  </span>
                )}
              </span>
              Cart
            </button>
          </div>
        </div>
      </header>

      {children}

      {searchOpen && (
        <div className="search-overlay">
          <button
            type="button"
            className="search-backdrop"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
          />
          <section
            id="search-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="search-title"
            className="search-panel"
          >
            <div className="search-panel-content">
              <div className="mb-4 flex items-center justify-between">
                <h2 id="search-title" className="text-xl font-semibold">
                  Search
                </h2>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full p-2 text-sm text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                  aria-label="Close search"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    className="h-5 w-5"
                  >
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-zinc-300 px-3 py-2 focus-within:border-zinc-950">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="h-5 w-5 shrink-0 text-zinc-500"
                >
                  <circle cx="10.8" cy="10.8" r="6.8" />
                  <path d="m16 16 4.2 4.2" />
                </svg>
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search products"
                  aria-label="Search products"
                  className="min-w-0 flex-1 border-0 bg-transparent text-sm outline-none"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    className="text-sm text-zinc-500 underline underline-offset-2 hover:text-zinc-950"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="search-results">
                <h3 className="mb-2 mt-5 text-xs font-medium uppercase tracking-wide text-zinc-500">
                  {normalizedSearchTerm ? "Products" : "Popular products"}
                </h3>
                {searchResults.length > 0 ? (
                  <ul aria-label="Search results">
                    {searchResults.map((product) => (
                      <li key={product.slug}>
                        <Link
                          href={product.href}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center gap-4 border-b border-zinc-100 py-3 hover:bg-zinc-50"
                        >
                          <Image
                            src={product.image}
                            alt={`${product.name} in ${product.color}`}
                            width={48}
                            height={60}
                            className="shrink-0 bg-zinc-100 object-cover"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium">
                              {product.name}
                            </span>
                            <span className="mt-1 block text-xs text-zinc-500">
                              {product.color}
                            </span>
                          </span>
                          <span className="shrink-0 text-sm">
                            {formatPrice(product.price)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p role="status" className="py-8 text-center text-sm text-zinc-500">
                    No products found. Try a different search.
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      <footer className="border-t border-zinc-200 px-5 py-8 md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <Link
            href="/policies/privacy-policy"
            className="text-sm text-zinc-600 hover:text-zinc-950"
          >
            Privacy Policy
          </Link>
        </div>
      </footer>

      {cartOpen && (
        <div className="cart-overlay">
          <button
            type="button"
            className="cart-backdrop"
            aria-label="Close cart"
            onClick={() => setCartOpen(false)}
          />
          <aside
            id="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="cart-panel"
          >
            <div className="flex items-center justify-between px-3 py-3">
              <div className="flex items-center gap-2">
                <h2 id="cart-title" className="text-xl font-semibold">
                  Cart
                </h2>
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-zinc-950 px-1 text-xs text-white">
                  {itemCount}
                </span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full p-2 hover:bg-zinc-100"
                aria-label="Close cart"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="h-5 w-5"
                >
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-3">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="text-lg font-medium">Your cart is empty</p>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="mt-4 text-sm underline underline-offset-4"
                  >
                    Continue shopping
                  </button>
                </div>
              ) : (
                <ul aria-label="Cart items">
                  {cart.map((item) => (
                    <li key={item.id} className="flex gap-5 py-4">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={48}
                        height={60}
                        className="shrink-0 bg-zinc-100 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex justify-between gap-3">
                          <div>
                            <h3 className="text-sm font-medium">{item.name}</h3>
                            <p className="mt-1 text-xs text-zinc-500">
                              {item.color} / {item.size}
                            </p>
                          </div>
                          <p className="shrink-0 text-sm">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>

                        <div className="mt-2 flex items-center gap-2">
                          <div
                            role="group"
                            aria-label={`Quantity for ${item.name}`}
                            className="flex h-6 items-center rounded-full border border-zinc-300"
                          >
                            <button
                              type="button"
                              onClick={() => adjustQuantity(item.id, -1)}
                              disabled={item.quantity === 1}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="px-2 text-sm leading-none disabled:cursor-not-allowed disabled:text-zinc-300"
                            >
                              −
                            </button>
                            <input
                              type="number"
                              min="1"
                              step="1"
                              value={item.quantity}
                              onChange={(event) =>
                                changeQuantity(item.id, Number(event.target.value))
                              }
                              aria-label={`Quantity of ${item.name}`}
                              className="w-8 appearance-none border-0 bg-transparent p-0 text-center text-xs outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => adjustQuantity(item.id, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="px-2 text-sm leading-none"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="rounded p-1 text-zinc-500 hover:text-zinc-950"
                            aria-label={`Remove ${item.name} from cart`}
                          >
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-4 w-4"
                            >
                              <path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="px-3 pb-3 pt-2">
              <form onSubmit={applyDiscount} className="mb-4">
                <div className="flex gap-2">
                  <input
                    id="discount-code"
                    value={discountCode}
                    onChange={(event) => setDiscountCode(event.target.value)}
                    placeholder="Discount code"
                    aria-label="Discount code"
                    className="min-w-0 flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-950"
                  />
                  <button
                    type="submit"
                    disabled={!discountCode.trim()}
                    className="rounded-lg bg-zinc-500 px-4 text-sm font-medium text-white hover:bg-zinc-600 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    Apply
                  </button>
                </div>
                {discountMessage && (
                  <p role="status" className="mt-2 text-sm text-zinc-600">
                    {discountMessage}
                  </p>
                )}
              </form>

              {discount > 0 && (
                <div className="mb-2 flex justify-between text-sm text-green-700">
                  <span>Demo discount (10%)</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between font-semibold">
                <span>Estimated total</span>
                <span className="text-lg">{formatPrice(estimatedTotal)}</span>
              </div>
              <p className="mt-2 text-xs text-zinc-500">
                Taxes and shipping calculated at checkout.
              </p>

              <button
                type="button"
                disabled={cart.length === 0}
                onClick={() =>
                  setCheckoutMessage(
                    "Checkout is a demo. Connect a commerce backend to accept orders and payments.",
                  )
                }
                className="mt-5 w-full rounded-lg bg-black px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-300"
              >
                Go to Checkout
              </button>
              {checkoutMessage && (
                <p role="status" className="mt-3 text-sm text-zinc-600">
                  {checkoutMessage}
                </p>
              )}
            </div>
          </aside>
        </div>
      )}
    </CartContext.Provider>
  );
}
