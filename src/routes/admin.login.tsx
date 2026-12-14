import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { DEMO_ADMIN, useStore } from "@/lib/store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/login")({
  head: () => pageHead("Admin Login", "Funky Collection demo admin login."),
  component: Login,
});

function Login() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [err, setErr] = useState("");
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4">
      <form onSubmit={(e) => { e.preventDefault(); if (login(email, pw, remember)) void navigate({ to: "/admin" }); else setErr("Invalid email or password"); }} className="w-full max-w-md bg-card p-8">
        <p className="font-display text-2xl text-ink">FUNKY<span className="text-accent">.</span>ADMIN</p>
        <div className="mt-4 bg-muted p-3 text-sm"><b>Demo credentials</b><br />Email: {DEMO_ADMIN.email}<br />Password: {DEMO_ADMIN.password}</div>
        <button type="button" onClick={() => { setEmail(DEMO_ADMIN.email); setPw(DEMO_ADMIN.password); }} className="mt-3 w-full border border-ink py-2 text-xs font-bold uppercase tracking-widest">Auto-Fill Demo Credentials</button>
        <label htmlFor="em" className="mt-5 block text-xs font-bold uppercase">Email</label>
        <input id="em" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full border border-input px-3 py-2.5" />
        <label htmlFor="pw" className="mt-4 block text-xs font-bold uppercase">Password</label>
        <div className="relative"><input id="pw" type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)} className="mt-1 w-full border border-input px-3 py-2.5 pr-10" />
          <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)} className="absolute right-3 top-3.5">{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div>
        <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />Remember me</label>
        {err && <p role="alert" className="mt-3 text-sm text-destructive">{err}</p>}
        <button className="mt-5 w-full bg-accent py-3 text-xs font-bold uppercase tracking-widest text-accent-foreground">Login</button>
        <p className="mt-4 text-xs text-muted-foreground">Demo-only frontend login stored in this browser — not production-secure.</p>
        <Link to="/" className="mt-3 block text-center text-sm underline">Back to store</Link>
      </form>
    </div>
  );
}
