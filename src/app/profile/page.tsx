"use client";

import { FloatingChatButton } from "@/components/FloatingChatButton";
import { FloatingScrollTopButton } from "@/components/FloatingScrollTopButton";
import { InfoCard } from "@/components/InfoCard";
import { SectionTitleBar } from "@/components/SectionTitleBar";
import { TopBanner } from "@/components/TopBanner";
import { useClientProfile } from "@/lib/client-session";
import { dashboardMenuItems } from "@/lib/navigation";

export default function ProfilePage() {
  const profile = useClientProfile();

  return (
    <main className="min-h-screen bg-page pb-24 text-surface-foreground">
      <TopBanner
        eyebrow="PROFILE"
        title="ZenithPay UK"
        subtitle="Client identity, contact details, and account settings."
        menuItems={dashboardMenuItems}
        profileName={profile.fullName}
      />

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-6 sm:px-6 lg:px-8">
        <SectionTitleBar
          title="CLIENT PROFILE"
          subtitle="Profile values reflect the latest mock registration or login session saved in the browser."
        />

        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="bank-card rounded-[28px] bg-white p-6">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Full name</span>
                <input className="w-full rounded-[20px] border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-panel-blue" defaultValue={profile.fullName} />
              </label>
              <label className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Email address</span>
                <input className="w-full rounded-[20px] border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-panel-blue" defaultValue={profile.email} />
              </label>
              <label className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Phone number</span>
                <input className="w-full rounded-[20px] border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-panel-blue" defaultValue={profile.phone} />
              </label>
              <label className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Country</span>
                <input className="w-full rounded-[20px] border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-panel-blue" defaultValue={profile.country} />
              </label>
            </div>

            <button className="mt-6 w-full rounded-full bg-[linear-gradient(135deg,#17359f,#3059f0)] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(23,53,159,0.24)] transition">
              Save profile
            </button>
          </article>

          <div className="grid gap-4">
            <InfoCard label="Verification" value="Tier 2" note="Completed review" />
            <InfoCard label="Preferred contact" value="Email" note="Response within 1 hour" />
            <InfoCard label="Security status" value="Protected" tone="success" note="Two-step ready" />
          </div>
        </div>
      </section>

      <FloatingChatButton href="/contact" />
      <FloatingScrollTopButton />
    </main>
  );
}
