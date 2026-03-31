"use client";

import { FloatingChatButton } from "@/components/FloatingChatButton";
import { FloatingScrollTopButton } from "@/components/FloatingScrollTopButton";
import { SectionTitleBar } from "@/components/SectionTitleBar";
import { TopBanner } from "@/components/TopBanner";
import { useClientProfile } from "@/lib/client-session";
import { dashboardMenuItems, supportChannels } from "@/lib/navigation";

export default function ContactPage() {
  const profile = useClientProfile();

  return (
    <main className="min-h-screen bg-page pb-24 text-surface-foreground">
      <TopBanner
        eyebrow="SUPPORT"
        title="ZenithPay UK"
        subtitle="Client support, relationship desk access, and onboarding help."
        menuItems={dashboardMenuItems}
        profileName={profile.fullName}
      />

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-6 sm:px-6 lg:px-8">
        <SectionTitleBar
          title="CONTACT SUPPORT"
          subtitle="A dark-blue help surface, white message form, and mobile-first stacked channels keep support easy to reach."
        />

        <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <article className="rounded-[28px] bg-[linear-gradient(135deg,#17359f,#3059f0)] p-6 text-white shadow-[0_24px_60px_rgba(23,53,159,0.24)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/[0.7]">
              Support desk
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight">
              Speak with a client specialist.
            </h2>
            <div className="mt-6 space-y-3 text-sm leading-7 text-white/[0.82]">
              <p>Email: support@zenithpay.co.uk</p>
              <p>Phone: +44 20 7000 9000</p>
              <p>Hours: Mon to Sun, 24/7 coverage</p>
            </div>

            <div className="mt-6 grid gap-3">
              {supportChannels.map((channel) => (
                <div key={channel.title} className="rounded-[20px] border border-white/12 bg-white/[0.08] p-4">
                  <p className="text-sm font-semibold">{channel.title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/[0.78]">{channel.detail}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="bank-card rounded-[28px] bg-white p-6">
            <div className="grid gap-5">
              <label className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Name</span>
                <input className="w-full rounded-[20px] border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-panel-blue" placeholder="Client name" defaultValue={profile.fullName} />
              </label>
              <label className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Email</span>
                <input className="w-full rounded-[20px] border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-panel-blue" placeholder="client@example.com" defaultValue={profile.email} />
              </label>
              <label className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Message</span>
                <textarea className="min-h-36 w-full rounded-[20px] border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-panel-blue" placeholder="Describe your request..." defaultValue="I need help reviewing a recent transfer and confirming my available balance." />
              </label>
            </div>

            <button className="mt-6 w-full rounded-full bg-[linear-gradient(135deg,#17359f,#3059f0)] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(23,53,159,0.24)] transition">
              Send message
            </button>
          </article>
        </div>
      </section>

      <FloatingChatButton href="/contact" />
      <FloatingScrollTopButton />
    </main>
  );
}
