import { Link } from "@tanstack/react-router";
import { useStore } from "@/lib/store";

export function Footer() {
  const { data } = useStore();
  const s = data.settings;
  return (
    <footer className="bg-ink pb-28 pt-16 text-ink-foreground md:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl tracking-wider">FUNKY<span className="text-accent">.</span>COLLECTION</p>
          <p className="mt-3 text-sm opacity-70">Men's Fashion | Casual Wear | Imported Collections</p>
          <p className="mt-6 inline-block rounded-sm border border-accent px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-accent">100% Prepaid · No COD</p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm opacity-80">
            <li><Link to="/" className="hover:text-accent">Home</Link></li>
            <li><Link to="/shop" className="hover:text-accent">Shop</Link></li>
            <li><Link to="/new-arrivals" className="hover:text-accent">New Arrivals</Link></li>
            <li><Link to="/trending" className="hover:text-accent">Trending</Link></li>
            <li><Link to="/about" className="hover:text-accent">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Customer Support</h3>
          <ul className="mt-4 space-y-2.5 text-sm opacity-80">
            <li><Link to="/shipping-policy" className="hover:text-accent">Shipping Policy</Link></li>
            <li><Link to="/return-policy" className="hover:text-accent">Return Policy</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-accent">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-accent">Terms &amp; Conditions</Link></li>
            <li><Link to="/wishlist" className="hover:text-accent">Wishlist</Link></li>
            <li><Link to="/cart" className="hover:text-accent">Cart</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Contact</h3>
          <p className="mt-4 text-sm opacity-80">{s.address}</p>
          <p className="mt-3 text-sm">
            Phone: <a href={`tel:${s.phone.replace(/\s/g, "")}`} className="hover:text-accent">{s.phone}</a>
          </p>
          <p className="mt-2 text-sm opacity-70">{s.hours}</p>
          <p className="mt-3 text-xs opacity-60">Payments: Debit card · NFC mobile payments · UPI</p>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-charcoal px-4 pt-6 text-xs opacity-80 md:flex-row md:items-center md:justify-between md:px-8">
        <p>© 2026 {s.storeName}. All rights reserved.</p>
        <p>Designed and development by SOSynch Ai Tech</p>
        <Link to="/admin/login" className="font-semibold underline underline-offset-4 hover:text-accent">Admin Login</Link>
      </div>
    </footer>
  );
}
