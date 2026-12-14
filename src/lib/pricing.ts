import type { Coupon } from "./types";

export function discountPercent(price: number, mrp: number) {
  if (mrp <= 0 || price >= mrp) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function computeTotals(
  lines: { price: number; qty: number }[],
  coupon: Coupon | null | undefined,
  delivery: { fee: number; freeAbove: number },
) {
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  let discount = 0;
  let couponError = "";
  if (coupon) {
    if (!coupon.active) couponError = "This coupon is no longer active.";
    else if (subtotal < coupon.minOrder) couponError = `Add items worth ₹${coupon.minOrder - subtotal} more to use ${coupon.code}.`;
    else discount = Math.round((subtotal * coupon.percent) / 100);
  }
  const afterDiscount = subtotal - discount;
  const shipping = subtotal === 0 || afterDiscount >= delivery.freeAbove ? 0 : delivery.fee;
  return { subtotal, discount, shipping, total: afterDiscount + shipping, couponError };
}

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
