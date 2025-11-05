"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await signIn("credentials", { email, password, redirect: true, callbackUrl: "/dashboard" });
    // next-auth will redirect on success
    if ((res as any)?.error) setError("Invalid credentials");
  }

  return (
    <div className="max-w-sm mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Sign in</h2>
      <form onSubmit={submit} className="space-y-3 card p-4">
        <input className="border rounded-md w-full px-3 py-2 bg-transparent" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="border rounded-md w-full px-3 py-2 bg-transparent" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <button className="btn btn-primary w-full" type="submit">Sign in</button>
      </form>
    </div>
  );
}


