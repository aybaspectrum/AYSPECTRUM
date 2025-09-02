"use client";

import { signIn } from "next-auth/react";
import { Button } from "@heroui/react";
import EmailSignInForm from "./EmailSignInForm";

export default function SignInPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="bg-white/10 p-8 rounded-xl shadow-lg w-full max-w-md flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-center text-white">Sign In</h1>
        <Button className="w-full" onClick={() => signIn("google")}>Sign in with Google</Button>
        <Button className="w-full" onClick={() => signIn("github")}>Sign in with GitHub</Button>
        <Button className="w-full" onClick={() => signIn("facebook")}>Sign in with Facebook</Button>
        <Button className="w-full" onClick={() => signIn("linkedin")}>Sign in with LinkedIn</Button>
        <div className="text-center text-gray-400 mt-4">
          Or sign in with email/password
        </div>
        <EmailSignInForm />
      </div>
    </div>
  );
}
