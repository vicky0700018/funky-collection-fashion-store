import type { Category, Coupon, Customer, Order, Product, StoreData, Testimonial } from "./types";

const SHIRT = ["M", "L", "XL"];
const JEANS = ["28", "30", "32", "34", "36"];

export const initialCategories: Category[] = [
  { id: "casual-shirts", name: "Casual Shirts", image: "asset:p01", description: "Everyday shirts with a sharp fit." },
  { id: "trendy-shirts", name: "Trendy Shirts", image: "asset:p05", description: "Statement collars, stripes and textures." },
  { id: "floral-shirts", name: "Floral Print Shirts", image: "asset:p03", description: "Bold prints for weekends and holidays." },
  { id: "imported-shirts", name: "Imported Shirts", image: "asset:p06", description: "Hand-picked imported fabrics." },
  { id: "tshirts", name: "Premium T-Shirts", image: "asset:p07", description: "Heavyweight cotton, clean silhouettes." },
  { id: "jeans", name: "Men's Jeans", image: "asset:p09", description: "Sizes 28 to 36, slim to tapered." },
  { id: "trousers", name: "Trousers", image: "asset:p11", description: "Tailored trousers and chinos." },
  { id: "combos", name: "Imported Fashion Combos", image: "asset:p13", description: "Matched outfits, ready to wear." },
];

type Seed = [string, string, number, number, number, string[], string, string, Partial<Product>?];
const seeds: Seed[] = [
  ["Sky Oxford Casual Shirt", "casual-shirts", 1299, 2199, 34, ["p01", "life1"], "Soft brushed oxford cotton in a calm sky blue. Button-down collar, curved hem and a tailored fit that works tucked or untucked.", "2026-12-10", { isNew: true, isBestSeller: true }],
  ["Olive Linen Casual Shirt", "casual-shirts", 1499, 2499, 22, ["p02", "life5"], "Breathable pure linen in deep olive. Relaxed fit with a single chest pocket — made for Kolhapur summers.", "2026-12-08", { isNew: true }],
  ["Monochrome Tropical Floral Shirt", "floral-shirts", 1199, 1999, 18, ["p03", "life3"], "Black and white tropical print on fluid viscose. Camp collar and short sleeves for an easy holiday look.", "2026-12-05", { isTrending: true, isBestSeller: true }],
  ["Maroon Bloom Rayon Shirt", "floral-shirts", 999, 1799, 26, ["p04"], "Rich maroon florals on soft rayon. Lightweight, drapes beautifully and keeps its colour wash after wash.", "2026-11-28", { isTrending: true }],
  ["Cuban Stripe Resort Shirt", "trendy-shirts", 1399, 2299, 15, ["p05", "life2"], "Cream and brown vertical stripes with a Cuban collar. The shirt everyone asks about.", "2026-12-11", { isNew: true, isTrending: true }],
  ["Imported Navy Satin Shirt", "imported-shirts", 1899, 3299, 9, ["p06", "life4"], "Imported satin-finish fabric with a subtle sheen. Sharp collar, concealed placket, party ready.", "2026-11-20", { isImported: true, isBestSeller: true, isTrending: true }],
  ["Heavyweight Oversized Tee — White", "tshirts", 799, 1299, 40, ["p07"], "240 GSM combed cotton, dropped shoulders and a boxy oversized fit. Holds its shape all day.", "2026-12-12", { isNew: true, isBestSeller: true }],
  ["Premium Polo — Charcoal", "tshirts", 899, 1499, 30, ["p08"], "Pique-knit polo in charcoal grey with a ribbed collar. Smart enough for work, easy for weekends.", "2026-11-15", { isBestSeller: true }],
  ["Indigo Slim Fit Jeans", "jeans", 1599, 2799, 28, ["p09", "life3"], "Deep indigo stretch denim in a slim fit. Comfortable rise and a clean finish. Sizes 28–36.", "2026-11-30", { isBestSeller: true, isTrending: true }],
  ["Light Wash Ripped Tapered Jeans", "jeans", 1699, 2899, 12, ["p10"], "Vintage light wash with subtle rips and a tapered leg. Pairs perfectly with oversized tees.", "2026-12-09", { isNew: true, isTrending: true }],
  ["Khaki Tailored Trousers", "trousers", 1399, 2299, 20, ["p11"], "Cotton-stretch khaki trousers with a tailored taper. A wardrobe essential.", "2026-11-22", { isBestSeller: true }],
  ["Grey Pleated Trousers", "trousers", 1599, 2599, 0, ["p12"], "Soft grey pleated trousers with a relaxed thigh and a neat ankle. Smart-casual done right.", "2026-11-18", {}],
  ["Imported Black Co-ord Set", "combos", 2999, 4999, 8, ["p13", "life2"], "Imported matching shirt and trouser set in deep black. One outfit, zero effort.", "2026-12-07", { isImported: true, isTrending: true, isNew: true }],
  ["Mint Shirt & White Jeans Combo", "combos", 2499, 3999, 10, ["p14"], "Pastel mint shirt paired with crisp white denim. A ready summer combination.", "2026-12-02", { isImported: true }],
  ["Red Buffalo Check Flannel", "casual-shirts", 1199, 1999, 17, ["p15"], "Brushed flannel in classic red and black checks. Warm, soft and great as an overshirt.", "2026-11-10", { isBestSeller: true }],
  ["Mustard Corduroy Overshirt", "trendy-shirts", 1799, 2999, 11, ["p16"], "Fine-wale corduroy in a rich mustard tone. Layer it over a tee for an instant upgrade.", "2026-12-06", { isTrending: true, isNew: true }],
  ["Graphic Street Tee — Black", "tshirts", 699, 1199, 35, ["p17"], "Black cotton tee with a bold front graphic in electric orange accents.", "2026-12-03", { isTrending: true }],
  ["Navy Ditsy Floral Shirt", "floral-shirts", 1099, 1899, 21, ["p18"], "Navy shirt with a tiny white floral print. Subtle, smart and easy to wear.", "2026-11-25", {}],
  ["Imported Beige Linen Combo", "combos", 3299, 5499, 6, ["p19", "life2"], "Imported linen shirt and matching trousers in warm beige. Effortless resort style.", "2026-12-13", { isImported: true, isNew: true, isBestSeller: true }],
  ["Black Slim Jeans & Henley Combo", "combos", 2299, 3699, 14, ["p20"], "Black slim jeans with a grey henley tee — a versatile everyday pairing.", "2026-11-12", {}],
  ["Imported Linen Resort Shirt", "imported-shirts", 1999, 3499, 7, ["life5", "p02"], "Imported washed linen with a camp collar, cut for sun and sea.", "2026-12-01", { isImported: true, isTrending: true }],
  ["Crisp White Casual Shirt", "casual-shirts", 1099, 1899, 25, ["life1", "p01"], "A perfectly crisp white cotton shirt — the base of every great outfit.", "2026-11-05", { isBestSeller: true }],
  ["Black Denim Jacket Look Tee", "tshirts", 849, 1399, 19, ["life4", "p17"], "Premium black crew-neck tee, pictured styled with our denim layer.", "2026-11-08", {}],
  ["Beige Overshirt Co-ord", "combos", 2799, 4499, 5, ["life2", "p19"], "Imported beige overshirt with matching trousers. Clean, premium, minimal.", "2026-12-04", { isImported: true }],
];

export const initialProducts: Product[] = seeds.map(([name, category, price, mrp, stock, imgs, description, createdAt, flags], i) => ({
  id: `fc-${String(i + 1).padStart(3, "0")}`,
  name,
  category,
  price,
  mrp,
  stock,
  sizes: category === "jeans" || category === "trousers" ? JEANS : SHIRT,
  images: imgs.map((k) => `asset:${k}`),
  description,
  createdAt,
  isNew: false,
  isTrending: false,
  isBestSeller: false,
  isImported: category.startsWith("imported"),
  popularity: 100 - ((i * 37) % 90),
  ...flags,
}));

export const initialCustomers: Customer[] = [
  { id: "c1", name: "Rohan Patil", phone: "+91 98220 11223", email: "rohan.patil@example.com", city: "Kolhapur", joined: "2026-08-12" },
  { id: "c2", name: "Aditya Kulkarni", phone: "+91 97654 33421", email: "", city: "Pune", joined: "2026-09-03" },
  { id: "c3", name: "Sahil Shaikh", phone: "+91 90110 45678", email: "sahil.s@example.com", city: "Mumbai", joined: "2026-09-21" },
  { id: "c4", name: "Pranav Jadhav", phone: "+91 88888 21345", email: "", city: "Sangli", joined: "2026-10-10" },
  { id: "c5", name: "Karan Mehta", phone: "+91 99201 77654", email: "karan.m@example.com", city: "Bengaluru", joined: "2026-10-29" },
  { id: "c6", name: "Omkar Desai", phone: "+91 95450 66120", email: "", city: "Satara", joined: "2026-11-14" },
];

const P = initialProducts;
const line = (idx: number, size: string, qty: number) => {
  const p = P[idx]!;
  return { productId: p.id, name: p.name, size, qty, price: p.price, image: p.images[0] ?? "" };
};
const mk = (id: string, c: Customer, items: ReturnType<typeof line>[], status: Order["status"], date: string, addr: string, state: string, pin: string): Order => {
  const subtotal = items.reduce((s, l) => s + l.price * l.qty, 0);
  const shipping = subtotal >= 1499 ? 0 : 99;
  return { id, customerId: c.id, customerName: c.name, phone: c.phone, email: c.email, address: addr, city: c.city, state, pin, items, subtotal, discount: 0, shipping, total: subtotal + shipping, coupon: "", payment: "UPI (demo)", status, date };
};
const C = initialCustomers as [Customer, Customer, Customer, Customer, Customer, Customer];
export const initialOrders: Order[] = [
  mk("FC10241", C[0], [line(0, "L", 1), line(8, "32", 1)], "Delivered", "2026-11-18", "Rajarampuri 5th Lane", "Maharashtra", "416008"),
  mk("FC10242", C[1], [line(5, "M", 1)], "Delivered", "2026-11-22", "Kothrud, Paud Road", "Maharashtra", "411038"),
  mk("FC10243", C[2], [line(12, "L", 1), line(6, "XL", 2)], "Shipped", "2026-12-05", "Andheri West", "Maharashtra", "400058"),
  mk("FC10244", C[3], [line(2, "M", 1)], "Processing", "2026-12-09", "Vishrambag", "Maharashtra", "416415"),
  mk("FC10245", C[4], [line(18, "L", 1), line(9, "30", 1)], "Pending", "2026-12-12", "Indiranagar", "Karnataka", "560038"),
  mk("FC10246", C[5], [line(7, "XL", 1)], "Pending", "2026-12-13", "Shahupuri", "Maharashtra", "415002"),
  mk("FC10247", C[0], [line(15, "L", 1)], "Cancelled", "2026-12-01", "Rajarampuri 5th Lane", "Maharashtra", "416008"),
];

export const initialCoupons: Coupon[] = [
  { code: "FUNKY10", percent: 10, minOrder: 999, active: true },
  { code: "STYLE20", percent: 20, minOrder: 2999, active: true },
  { code: "WELCOME15", percent: 15, minOrder: 1499, active: true },
  { code: "DIWALI25", percent: 25, minOrder: 3999, active: false },
];

const testimonials: Testimonial[] = [
  { id: "t1", name: "Rohan P.", city: "Kolhapur", rating: 5, text: "Best collection of shirts in Laxmipuri. The floral shirts are always one step ahead of the trend." },
  { id: "t2", name: "Aditya K.", city: "Pune", rating: 5, text: "Ordered the imported co-ord set online — delivered in four days and the fabric feels premium." },
  { id: "t3", name: "Sahil S.", city: "Mumbai", rating: 4, text: "Great jeans fit. Size 32 was perfect. Love that they show exact sizes available." },
  { id: "t4", name: "Pranav J.", city: "Sangli", rating: 5, text: "Paid by tap on my phone in store, super quick. Staff helped me put a full combo together." },
];

export const initialData: StoreData = {
  products: initialProducts,
  categories: initialCategories,
  orders: initialOrders,
  customers: initialCustomers,
  coupons: initialCoupons,
  hero: {
    image: "asset:hero",
    heading: "UPGRADE YOUR STYLE. OWN YOUR LOOK.",
    sub: "Discover the latest men's fashion, imported collections and everyday essentials at Funky Collection.",
    cta1: "SHOP COLLECTION",
    cta2: "EXPLORE TRENDING",
  },
  promos: [
    { id: "pr1", title: "Flat 40% Off Floral Shirts", text: "Limited-time offer on our bestselling prints. Use code FUNKY10 for an extra 10% off.", image: "asset:life5", cta: "Shop Florals", active: true },
    { id: "pr2", title: "Imported Combos from ₹2,299", text: "Matched outfits, imported fabrics. Free delivery on orders above ₹1,499.", image: "asset:life2", cta: "Shop Combos", active: true },
  ],
  testimonials,
  instagram: ["asset:life1", "asset:life4", "asset:p03", "asset:life2", "asset:p16", "asset:life5"],
  content: {
    about: "Funky Collection is a men's fashion and readymade garment store at Bindu Chowk, Laxmipuri, Kolhapur, offering stylish casual wear, trendy outfits, imported fashion combinations and the latest clothing collections.",
    aboutStory: "From a single rack of hand-picked shirts to one of Laxmipuri's favourite stops for men's fashion, we have always believed that style should be bold, fresh and accessible. Every piece in our store is selected for fit, fabric and attitude — so you walk out looking your best.",
    shipping: "We deliver across India. Orders are dispatched within 1–2 working days and usually arrive in 3–7 working days depending on your location. Delivery is free on orders above ₹1,499; a flat ₹99 fee applies below that. All orders are prepaid — Cash on Delivery is not available. You will receive tracking details on your mobile number once the order is shipped.",
    returns: "Unused products with original tags can be returned or exchanged within 7 days of delivery. Size exchanges are subject to stock availability. Sale items and combos marked final sale cannot be returned. Refunds for prepaid orders are processed to the original payment method within 5–7 working days after the return is received and checked.",
    privacy: "We collect only the details needed to process and deliver your order: your name, mobile number, delivery address and, if you choose, your email. We never sell your data. This demo website stores information only in your own browser.",
    terms: "By using this website you agree that product images are representative and colours may vary slightly. Prices and offers may change without notice. All orders are prepaid. This is a demonstration website; no real orders or payments are processed.",
  },
  sections: { categories: true, newArrivals: true, trending: true, imported: true, bestSellers: true, shirts: true, bottoms: true, combos: true, offers: true, why: true, delivery: true, testimonials: true, instagram: true, newsletter: true },
  settings: {
    storeName: "FUNKY COLLECTION",
    phone: "+91 98233 27532",
    whatsapp: "919823327532",
    address: "Bindu Chowk, Laxmipuri, Kolhapur, Maharashtra 416002, India",
    instagramUrl: "",
    facebookUrl: "",
    deliveryFee: 99,
    freeDeliveryAbove: 1499,
    deliveryDays: "3–7 working days",
    prepaidOnly: true,
    hours: "Mon–Sun, 10:30 AM – 9:30 PM",
  },
  activity: [
    { id: "a1", text: "Marked order FC10243 as Shipped", at: "2026-12-06T11:20:00" },
    { id: "a2", text: "Added product “Imported Beige Linen Combo”", at: "2026-12-13T09:05:00" },
    { id: "a3", text: "Deactivated coupon DIWALI25", at: "2026-11-30T18:40:00" },
  ],
  cart: [],
  wishlist: [],
  appliedCoupon: "",
  lastOrderId: "",
};
