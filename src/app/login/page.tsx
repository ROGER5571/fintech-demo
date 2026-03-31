"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { FloatingScrollTopButton } from "@/components/FloatingScrollTopButton";
import { MobileHero } from "@/components/MobileHero";
import { SectionTitleBar } from "@/components/SectionTitleBar";
import {
  readRememberedEmail,
  readStoredProfile,
  storeRememberedEmail,
  storeSessionProfile,
} from "@/lib/client-session";
import { publicMenuItems } from "@/lib/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(() => {
    const rememberedEmail = readRememberedEmail();
    const storedProfile = readStoredProfile();
    return rememberedEmail || storedProfile.email;
  });
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Enter your email address and password.");
      return;
    }

    if (!email.includes("@")) {
      setError("Use a valid email address.");
      return;
    }

    if (password.trim().length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setError("");
    setSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 700));

    const storedProfile = readStoredProfile();
    storeSessionProfile({
      ...storedProfile,
      email: email.trim(),
    });
    storeRememberedEmail(remember ? email.trim() : null);

    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-page pb-24 text-surface-foreground">
      <MobileHero
        eyebrow="Login"
        title="Sign in through a compact dark-blue banking entry screen."
        subtitle="The login route keeps the same mobile-first stacked flow, with a dark navy hero banner, rounded white form surface, and persistent support access."
        primaryAction={{ href: "/dashboard", label: "Open demo dashboard" }}
        secondaryAction={{ href: "/register", label: "Create account" }}
        menuItems={publicMenuItems}
        panelTitle="Secure access"
        panelBody="This demo validates simple mock credentials on the client side only, then routes into the redesigned dashboard with mock account and transaction content."
        metrics={[
          { label: "Session mode", value: "Demo" },
          { label: "Remember me", value: "Optional" },
          { label: "Support", value: "Always on" },
        ]}
      />

      <section className="bank-section mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionTitleBar
          title="Client access"
          subtitle="Inputs are optimized for touch, clear contrast, and quick sign-in on smaller screens."
        />

        <form
          onSubmit={handleSubmit}
          className="bank-card rounded-[30px] bg-white p-6 sm:p-8"
        >
          <div className="grid gap-6">
            <label className="space-y-2">
              <span className="bank-label">Work email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="bank-input w-full"
                placeholder="you@company.com"
              />
            </label>
            <label className="space-y-2">
              <span className="bank-label">Password</span>
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="bank-input w-full"
                placeholder="Enter your password"
              />
            </label>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 text-sm">
            <label className="flex items-center gap-2 text-slate-500">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="h-4 w-4 rounded border-slate-300"
              />
              Remember me
            </label>
            <Link href="/contact" className="font-semibold text-info-blue">
              Need help?
            </Link>
          </div>

          {error ? (
            <div className="mt-5 rounded-[20px] border border-danger-red/20 bg-danger-red/10 px-4 py-3 text-sm text-danger-red">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="bank-button mt-7 block w-full px-5 py-3.5 text-center text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>

          <p className="mt-5 text-center text-sm text-slate-500">
            Need a new account?{" "}
            <Link href="/register" className="font-semibold text-info-blue">
              Register here
            </Link>
            .
          </p>
        </form>
      </section>

      <FloatingChatButton href="/contact" />
      <FloatingScrollTopButton />
    </main>
  );
}
