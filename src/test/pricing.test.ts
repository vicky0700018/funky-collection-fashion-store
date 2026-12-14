import { describe, expect, it } from "vitest";
import { computeTotals, discountPercent } from "@/lib/pricing";

const delivery = { fee: 99, freeAbove: 1499 };
describe("cart totals", () => {
  it("applies coupon percent when minimum order is met", () => {
    const t = computeTotals([{ price: 1000, qty: 2 }], { code: "FUNKY10", percent: 10, minOrder: 999, active: true }, delivery);
    expect(t.discount).toBe(200);
    expect(t.shipping).toBe(0);
    expect(t.total).toBe(1800);
  });
  it("rejects coupon below minimum order", () => {
    const t = computeTotals([{ price: 500, qty: 1 }], { code: "STYLE20", percent: 20, minOrder: 2999, active: true }, delivery);
    expect(t.discount).toBe(0);
    expect(t.couponError).not.toBe("");
    expect(t.total).toBe(599);
  });
  it("ignores inactive coupons", () => {
    const t = computeTotals([{ price: 2000, qty: 1 }], { code: "OLD", percent: 50, minOrder: 0, active: false }, delivery);
    expect(t.discount).toBe(0);
  });
  it("computes discount percentage", () => {
    expect(discountPercent(750, 1500)).toBe(50);
  });
});
