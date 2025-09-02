"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button, Input } from "@heroui/react";

export default function EmailSignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });
    setLoading(false);
    if (res?.error) setError(res.error);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />
      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />
      <Button type="submit" className="w-full" isLoading={loading}>
        Sign in with Email
      </Button>
      {error && <div className="text-red-500 text-sm text-center">{error}</div>}
      <a href="/auth/forgot" className="text-xs text-center text-blue-400 hover:underline">Forgot password?</a>
    </form>
  );
}
