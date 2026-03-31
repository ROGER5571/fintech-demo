"use client";

import { FloatingChatButton } from "@/components/FloatingChatButton";
import { FloatingScrollTopButton } from "@/components/FloatingScrollTopButton";
import { SectionTitleBar } from "@/components/SectionTitleBar";
import { TopBanner } from "@/components/TopBanner";
import { useClientProfile } from "@/lib/client-session";
import { dashboardMenuItems, loanOptions } from "@/lib/navigation";

export default function LoanPage() {
  const profile = useClientProfile();

  return (
    <main className="min-h-screen bg-page pb-24 text-surface-foreground">
      <TopBanner
        eyebrow="LOAN DESK"
        title="ZenithPay UK"
        subtitle="Financing products presented through the same compact client interface."
        menuItems={dashboardMenuItems}
        profileName={profile.fullName}
      />

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-6 sm:px-6 lg:px-8">
        <SectionTitleBar
          title="LOAN OPTIONS"
          subtitle="Royal-blue and white card surfaces keep borrowing products visually aligned with the rest of the banking UI."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {loanOptions.map((card) => (
            <article key={card.title} className="bank-card rounded-[26px] bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-950">{card.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-500">{card.body}</p>
            </article>
          ))}
        </div>

        <SectionTitleBar
          title="APPLY NOW"
          subtitle="This is a mock enquiry form only, designed to match the new mobile banking visuals."
        />

        <div className="grid gap-4 lg:grid-cols-[1fr_0.82fr]">
          <article className="bank-card rounded-[28px] bg-white p-6">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Loan amount</span>
                <input className="w-full rounded-[20px] border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-panel-blue" placeholder="$25,000" />
              </label>
              <label className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Purpose</span>
                <input className="w-full rounded-[20px] border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-panel-blue" placeholder="Expansion funding" />
              </label>
            </div>
            <button className="mt-6 w-full rounded-full bg-[linear-gradient(135deg,#17359f,#3059f0)] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(23,53,159,0.24)] transition">
              Submit request
            </button>
          </article>

          <aside className="rounded-[28px] bg-[linear-gradient(135deg,#17359f,#3059f0)] p-6 text-white shadow-[0_24px_60px_rgba(23,53,159,0.24)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/[0.68]">
              Client fit
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight">
              Designed for quick mobile review.
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/[0.82]">
              {profile.fullName} can review product options, submit an enquiry, and move back to the dashboard without leaving the same visual system.
            </p>
          </aside>
        </div>
      </section>

      <FloatingChatButton href="/contact" />
      <FloatingScrollTopButton />
    </main>
  );
}
