// app/login/page.tsx
"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [err, setErr] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const router = useRouter();

  // if already logged in, send to /clients
  React.useEffect(() => {
    let mounted = true;
    (async () => {
      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      if (data.session) router.replace("/clients");
    })();
    return () => {
      mounted = false;
    };
  }, [router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErr(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) setErr(error.message);
    else router.replace("/clients");
  }

  const input =
    "w-full rounded-xl border border-neutral-300 bg-white p-2 text-sm text-neutral-900 " +
    "placeholder-neutral-400 outline-none focus:ring dark:border-neutral-700 " +
    "dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder-neutral-500";

  return (
    <main className="grid min-h-dvh place-items-center bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow dark:border-neutral-800 dark:bg-neutral-900"
      >
        <h1 className="text-xl font-semibold">Sign in</h1>

        <label className="block text-sm">
          <span className="mb-1 block text-neutral-700 dark:text-neutral-300">Email</span>
          <input
            className={input}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block text-neutral-700 dark:text-neutral-300">Password</span>
          <input
            className={input}
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {err && (
          <p className="text-sm text-rose-600 dark:text-rose-400" role="alert">
            {err}
          </p>
        )}

        <button
          disabled={loading}
          className="w-full rounded-xl bg-black px-3 py-2 text-white outline-none ring-0 transition disabled:opacity-50 dark:bg-white dark:text-black"
          type="submit"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>

        {/* tiny link back to landing */}
        <Link
          href="/"
          className="inline-block text-sm text-neutral-700 underline-offset-4 hover:underline dark:text-neutral-300"
        >
          ← Back to landing
        </Link>
      </form>
    </main>
  );
}
