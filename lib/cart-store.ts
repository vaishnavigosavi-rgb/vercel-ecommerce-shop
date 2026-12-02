import { products } from "@/data/products";

export type CartLine = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  color: string;
  size: string;
  quantity: number;
};

const CART_STORAGE_KEY = "vercel-shop-cart";
const EMPTY_CART: CartLine[] = [];
let cartSnapshot: CartLine[] = EMPTY_CART;
let cartSnapshotLoaded = false;
const cartListeners = new Set<() => void>();

function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.slug === "string" &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    typeof item.image === "string" &&
    typeof item.color === "string" &&
    typeof item.size === "string" &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );
}

function isLegacyCartLine(
  value: unknown,
): value is Omit<CartLine, "slug"> {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    typeof item.image === "string" &&
    typeof item.color === "string" &&
    typeof item.size === "string" &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );
}

function readCartFromStorage(): CartLine[] {
  try {
    const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) {
      return EMPTY_CART;
    }

    const parsed: unknown = JSON.parse(savedCart);
    if (!Array.isArray(parsed)) {
      console.error("Saved cart data was not an array.");
      return EMPTY_CART;
    }

    const validLines = parsed.flatMap((entry): CartLine[] => {
      if (isCartLine(entry)) {
        return [entry];
      }

      if (!isLegacyCartLine(entry)) {
        return [];
      }

      const product = products.find(
        (item) => item.name === entry.name && item.image === entry.image,
      );
      if (!product) {
        return [];
      }

      return [
        {
          ...entry,
          id: `${product.slug}:${entry.color}:${entry.size}`,
          slug: product.slug,
        },
      ];
    });
    if (validLines.length !== parsed.length) {
      console.error("Some saved cart entries were invalid and were skipped.");
    }
    return validLines;
  } catch (error) {
    console.error("Could not load the saved cart.", error);
    return EMPTY_CART;
  }
}

export function getCartSnapshot(): CartLine[] {
  if (typeof window === "undefined") {
    return EMPTY_CART;
  }

  if (!cartSnapshotLoaded) {
    cartSnapshot = readCartFromStorage();
    cartSnapshotLoaded = true;
  }

  return cartSnapshot;
}

export function subscribeToCart(onChange: () => void) {
  cartListeners.add(onChange);
  const handleStorageChange = (event: StorageEvent) => {
    if (event.key !== null && event.key !== CART_STORAGE_KEY) {
      return;
    }

    cartSnapshot = readCartFromStorage();
    cartSnapshotLoaded = true;
    onChange();
  };
  window.addEventListener("storage", handleStorageChange);

  return () => {
    cartListeners.delete(onChange);
    window.removeEventListener("storage", handleStorageChange);
  };
}

export function updateCart(updater: (currentCart: CartLine[]) => CartLine[]) {
  cartSnapshot = updater(getCartSnapshot());
  cartSnapshotLoaded = true;

  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartSnapshot));
  } catch (error) {
    console.error("Could not save the cart.", error);
  }

  cartListeners.forEach((listener) => listener());
}
