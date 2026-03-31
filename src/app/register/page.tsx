"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { FloatingScrollTopButton } from "@/components/FloatingScrollTopButton";
import { MobileHero } from "@/components/MobileHero";
import { SectionTitleBar } from "@/components/SectionTitleBar";
import { storeSessionProfile } from "@/lib/client-session";
import { publicMenuItems } from "@/lib/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    country: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (Object.values(form).some((value) => !value.trim())) {
      setError("Complete all registration fields before continuing.");
      return;
    }

    if (!form.email.includes("@")) {
      setError("Use a valid email address.");
      return;
    }

    if (form.phone.replace(/\D/g, "").length < 10) {
      setError("Use a valid mobile number.");
      return;
    }

    setError("");
    setSubmitting(true);

    window.localStorage.setItem(
      "zenithpay-registration",
      JSON.stringify({ ...form, createdAt: new Date().toISOString() }),
    );
    storeSessionProfile({
      ...form,
      city: "London",
      createdAt: new Date().toISOString(),
    });

    await new Promise((resolve) => setTimeout(resolve, 700));
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-page pb-24 text-surface-foreground">
      <MobileHero
        eyebrow="Register"
        title="Open a mock banking profile with a clear mobile onboarding flow."
        subtitle="The registration page uses the same dark image-led hero, white rounded form card, and stacked mobile spacing as the rest of the redesigned experience."
        primaryAction={{ href: "/dashboard", label: "View demo dashboard" }}
        secondaryAction={{ href: "/login", label: "Go to sign in" }}
        menuItems={publicMenuItems}
        panelTitle="Mock onboarding"
        panelBody="This form stores demo data locally and redirects into the banking dashboard. No live services, payments, or personal account validation are involved."
        metrics={[
          { label: "Form style", value: "Stacked" },
          { label: "Data mode", value: "Mock" },
          { label: "Completion", value: "Fast" },
        ]}
      />

      <section className="bank-section mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <SectionTitleBar
          title="Create account"
          subtitle="Rounded fields, dark page framing, and a single primary action keep the form focused on mobile."
        />

        <form
          onSubmit={handleSubmit}
          className="bank-card rounded-[30px] bg-white p-6 sm:p-8"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <label className="space-y-2">
              <span className="bank-label">Full name</span>
              <input
                type="text"
                name="fullName"
                autoComplete="name"
                value={form.fullName}
                onChange={(event) => updateField("fullName", event.target.value)}
                className="bank-input w-full"
                placeholder="Client name"
              />
            </label>
            <label className="space-y-2">
              <span className="bank-label">Email address</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                className="bank-input w-full"
                placeholder="name@example.com"
              />
            </label>
            <label className="space-y-2">
              <span className="bank-label">Mobile number</span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                className="bank-input w-full"
                placeholder="+44 7000 000000"
              />
            </label>
            <label className="space-y-2">
              <span className="bank-label">Country</span>
              <input
                type="text"
                name="country"
                autoComplete="country-name"
                value={form.country}
                onChange={(event) => updateField("country", event.target.value)}
                className="bank-input w-full"
                placeholder="United Kingdom"
              />
            </label>
          </div>

          {error ? (
            <div className="mt-5 rounded-[20px] border border-danger-red/20 bg-danger-red/10 px-4 py-3 text-sm text-danger-red">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="bank-button mt-7 w-full px-5 py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Creating account..." : "Register account"}
          </button>

          <p className="mt-5 text-center text-sm text-slate-500">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-info-blue">
              Sign in here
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
