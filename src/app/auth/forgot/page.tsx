"use client";
import { useState } from "react";
import { Button, Input } from "@heroui/react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    // TODO: Call backend API to send reset email
    setTimeout(() => {
      setSent(true);
      setLoading(false);
    }, 1000);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="bg-white/10 p-8 rounded-xl shadow-lg w-full max-w-md flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-center text-white">Forgot Password</h1>
        {sent ? (
          <div className="text-green-400 text-center">If an account exists, a reset link has been sent.</div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <Button type="submit" className="w-full" isLoading={loading}>
              Send Reset Link
            </Button>
            {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          </form>
        )}
      </div>
    </div>
  );
}
