import { toast } from "sonner";
import { useStore } from "./store";
import type { Product } from "./types";

export function useCart() {
  const { data, update } = useStore();
  const add = (p: Product, size: string, qty = 1) => {
    if (!size) {
      toast.error("Please select a size first");
      return false;
    }
    if (p.stock <= 0) {
      toast.error("This product is out of stock");
      return false;
    }
    update((d) => {
      const ex = d.cart.find((c) => c.productId === p.id && c.size === size);
      const cart = ex
        ? d.cart.map((c) => (c === ex ? { ...c, qty: Math.min(p.stock, c.qty + qty) } : c))
        : [...d.cart, { productId: p.id, size, qty: Math.min(p.stock, qty) }];
      return { ...d, cart };
    });
    toast.success(`${p.name} (${size}) added to cart`);
    return true;
  };
  const setQty = (productId: string, size: string, qty: number) =>
    update((d) => ({ ...d, cart: qty <= 0 ? d.cart.filter((c) => !(c.productId === productId && c.size === size)) : d.cart.map((c) => (c.productId === productId && c.size === size ? { ...c, qty } : c)) }));
  const toggleWish = (id: string) =>
    update((d) => {
      const has = d.wishlist.includes(id);
      toast(has ? "Removed from wishlist" : "Saved to wishlist");
      return { ...d, wishlist: has ? d.wishlist.filter((w) => w !== id) : [...d.wishlist, id] };
    });
  const lines = data.cart
    .map((c) => {
      const p = data.products.find((x) => x.id === c.productId);
      return p ? { ...c, product: p, price: p.price } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);
  return { add, setQty, toggleWish, lines, wishlist: data.wishlist };
}
