"use client";

import { useState } from "react";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { FloatingScrollTopButton } from "@/components/FloatingScrollTopButton";
import { SectionTitleBar } from "@/components/SectionTitleBar";
import { TopBanner } from "@/components/TopBanner";
import { useClientProfile } from "@/lib/client-session";
import { dashboardMenuItems } from "@/lib/navigation";

type TransferMode = "domestic" | "international";

export default function TransferPage() {
  const profile = useClientProfile();
  const [mode, setMode] = useState<TransferMode>("domestic");
  const [recipient, setRecipient] = useState("");
  const [accountRef, setAccountRef] = useState("");
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<null | {
    amount: string;
    mode: TransferMode;
    recipient: string;
    reference: string;
  }>(null);

  const switchMode = (nextMode: TransferMode) => {
    setMode(nextMode);
    setError("");
    setResult(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!recipient.trim() || !accountRef.trim() || !amount.trim() || !reference.trim()) {
      setError("Complete all transfer fields before submission.");
      return;
    }

    const parsedAmount = Number(amount.replace(/[^0-9.]/g, ""));
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError("Enter a valid transfer amount.");
      return;
    }

    if (mode === "domestic" && accountRef.replace(/\D/g, "").length < 8) {
      setError("Enter a valid domestic account number.");
      return;
    }

    if (mode === "international" && accountRef.trim().length < 10) {
      setError("Enter a valid IBAN or SWIFT reference.");
      return;
    }

    setError("");
    setSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 700));

    setResult({
      amount: `$${parsedAmount.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      mode,
      recipient: recipient.trim(),
      reference: reference.trim(),
    });
    setSubmitting(false);
  };

  return (
    <main className="min-h-screen bg-page pb-24 text-surface-foreground">
      <TopBanner
        eyebrow="TRANSFER"
        title="ZenithPay UK"
        subtitle="Initiate domestic or international transfers from a mobile-first form."
        menuItems={dashboardMenuItems}
        profileName={profile.fullName}
      />

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-6 sm:px-6 lg:px-8">
        <SectionTitleBar
          title="ADD FUNDS / TRANSFER"
          subtitle="Touch-friendly controls, royal-blue toggles, and a single rounded white card keep the transfer flow focused."
        />

        <div className="inline-flex w-full rounded-full bg-white p-1 shadow-[0_18px_40px_rgba(17,24,39,0.08)] sm:w-auto">
          <button
            type="button"
            onClick={() => switchMode("domestic")}
            className={`flex-1 rounded-full px-5 py-3 text-sm font-semibold transition sm:flex-none ${
              mode === "domestic"
                ? "bg-[linear-gradient(135deg,#17359f,#3059f0)] text-white"
                : "text-slate-700"
            }`}
          >
            Domestic
          </button>
          <button
            type="button"
            onClick={() => switchMode("international")}
            className={`flex-1 rounded-full px-5 py-3 text-sm font-semibold transition sm:flex-none ${
              mode === "international"
                ? "bg-[linear-gradient(135deg,#17359f,#3059f0)] text-white"
                : "text-slate-700"
            }`}
          >
            International
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_0.78fr]">
          <form onSubmit={handleSubmit} className="bank-card rounded-[28px] bg-white p-6">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Recipient name
                </span>
                <input
                  value={recipient}
                  onChange={(event) => setRecipient(event.target.value)}
                  className="w-full rounded-[20px] border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-panel-blue"
                  placeholder="Recipient"
                />
              </label>
              <label className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  {mode === "domestic" ? "Account number" : "IBAN / SWIFT"}
                </span>
                <input
                  value={accountRef}
                  onChange={(event) => setAccountRef(event.target.value)}
                  className="w-full rounded-[20px] border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-panel-blue"
                  placeholder={mode === "domestic" ? "0098453312" : "GB12 ZENI 1234 5678 9000"}
                />
              </label>
              <label className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Amount
                </span>
                <input
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  className="w-full rounded-[20px] border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-panel-blue"
                  placeholder="$5,000.00"
                />
              </label>
              <label className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Reference
                </span>
                <input
                  value={reference}
                  onChange={(event) => setReference(event.target.value)}
                  className="w-full rounded-[20px] border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-panel-blue"
                  placeholder="Invoice payment"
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
              className="mt-6 w-full rounded-full bg-[linear-gradient(135deg,#17359f,#3059f0)] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(23,53,159,0.24)] transition disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Submitting transfer..." : "Submit transfer"}
            </button>

            {result ? (
              <div className="mt-5 rounded-[22px] border border-success-green/20 bg-success-green/10 p-4 text-sm text-slate-900">
                <p className="font-semibold text-success-green">Transfer queued successfully.</p>
                <p className="mt-2 leading-6">
                  {result.mode === "domestic" ? "Domestic" : "International"} transfer of{" "}
                  <span className="font-semibold">{result.amount}</span> to{" "}
                  <span className="font-semibold">{result.recipient}</span>.
                </p>
                <p className="mt-1 text-slate-500">Reference: {result.reference}</p>
              </div>
            ) : null}
          </form>

          <aside className="rounded-[28px] bg-[linear-gradient(135deg,#17359f,#3059f0)] p-6 text-white shadow-[0_24px_60px_rgba(23,53,159,0.24)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/[0.68]">
              Payment notes
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight">
              Review before sending.
            </h2>
            <div className="mt-5 grid gap-3">
              <div className="rounded-[20px] border border-white/12 bg-white/[0.08] p-4 text-sm leading-6 text-white/[0.82]">
                Available balance remains highlighted separately on the dashboard so transfer decisions are quick to verify.
              </div>
              <div className="rounded-[20px] border border-white/12 bg-white/[0.08] p-4 text-sm leading-6 text-white/[0.82]">
                Client sending profile: {profile.fullName}
              </div>
              <div className="rounded-[20px] border border-white/12 bg-white/[0.08] p-4 text-sm leading-6 text-white/[0.82]">
                Use a clear payment reference to keep mock history readable in the transaction list.
              </div>
            </div>
          </aside>
        </div>
      </section>

      <FloatingChatButton href="/contact" />
      <FloatingScrollTopButton />
    </main>
  );
}
