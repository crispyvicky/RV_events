"use client";

import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Sparkles } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("maha@rvevents.co");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError("Invalid credentials or MongoDB not configured.");
      return;
    }
    router.push(params.get("callbackUrl") || "/admin");
    router.refresh();
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f4ee] px-4">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-10 h-64 w-64 rounded-full bg-teal-200/50 blur-3xl" />
        <div className="absolute -right-10 bottom-10 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl" />
      </div>

      <form
        onSubmit={onSubmit}
        className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-white/80 bg-white/80 p-8 shadow-[0_30px_80px_-40px_rgba(28,25,23,0.45)] backdrop-blur-xl"
      >
        <div className="mb-6 flex items-center gap-3">
          <span className="relative h-11 w-11 overflow-hidden rounded-full border border-stone-300 bg-[#0A1628]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/rv-monogram-metal.png?v=5" alt="" className="h-full w-full object-cover" />
          </span>
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-stone-400">RV EVENTS</p>
            <p className="mt-0.5 text-[11px] italic text-stone-500">
              Crafting Unforgettable Moments
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-stone-500">
              <Sparkles size={11} className="text-amber-500" />
              Studio access
            </p>
          </div>
        </div>

        <h1 className="font-display text-3xl text-stone-900">Admin login</h1>
        <p className="mt-2 text-sm text-stone-500">Single administrator access</p>

        <label className="admin-label mt-6" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="admin-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="admin-label mt-4" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          type="password"
          className="admin-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="mt-3 text-sm text-rose-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-2xl bg-stone-900 px-4 py-3 text-sm font-medium text-white shadow-lg shadow-stone-900/20 transition hover:bg-stone-800 disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
