"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { api } from "@/lib/api";

const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const isRegister = mode === "register";

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const values = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;

    try {
      if (isRegister) {
        await api("/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      }
      const data = await api("/auth/login", {
        method: "POST",
        body: new URLSearchParams({ username: values.email, password: values.password }),
      });
      localStorage.setItem("token", data.access_token);
      router.push("/dashboard");
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <form onSubmit={submit} className="w-full max-w-md space-y-4 rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-slate-900">
          {isRegister ? "Create your account" : "Welcome back"}
        </h1>
        {isRegister && (
          <>
            <input className={input} name="full_name" placeholder="Full name" required minLength={2} />
            <input className={input} name="phone" placeholder="Phone (optional)" />
          </>
        )}
        <input className={input} name="email" type="email" placeholder="Email" required />
        <input className={input} name="password" type="password" placeholder="Password" required minLength={8} />
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button disabled={busy} className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white disabled:opacity-50">
          {busy ? "Please wait..." : isRegister ? "Register" : "Log in"}
        </button>
        <Link href={isRegister ? "/login" : "/register"} className="block text-center text-sm text-indigo-600">
          {isRegister ? "Already have an account? Log in" : "New customer? Register"}
        </Link>
      </form>
    </main>
  );
}