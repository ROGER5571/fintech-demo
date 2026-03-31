"use client";

import { FloatingChatButton } from "@/components/FloatingChatButton";
import { FloatingScrollTopButton } from "@/components/FloatingScrollTopButton";
import { InfoCard } from "@/components/InfoCard";
import { SectionTitleBar } from "@/components/SectionTitleBar";
import { TopBanner } from "@/components/TopBanner";
import { useClientProfile } from "@/lib/client-session";
import {
  dashboardMenuItems,
  dashboardOverviewCards,
  recentTransactions,
} from "@/lib/navigation";

export default function DashboardPage() {
  const profile = useClientProfile();

  const personalizedCards = [
    { ...dashboardOverviewCards[0], note: `${profile.country} client account` },
    ...dashboardOverviewCards.slice(1),
  ];

  return (
    <main className="min-h-screen bg-page pb-24 text-surface-foreground">
      <TopBanner
        eyebrow="Client dashboard"
        title="ZenithPay UK"
        subtitle={`Welcome back, ${profile.fullName.split(" ")[0]}. Your account overview is ready.`}
        menuItems={dashboardMenuItems}
        profileName={profile.fullName}
      />

      <section className="bank-section mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <article className="bank-card animate-rise rounded-[30px] bg-white p-6 sm:p-7">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-slate-400">
            Welcome card
          </p>
          <h2 className="mt-3 text-[1.9rem] font-semibold leading-[1.08] text-slate-950 sm:text-[2.2rem]">
            {profile.fullName}, your ZenithPay UK dashboard is organized for quick mobile review.
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-slate-500">
            Mock balances, transaction history, and support access are grouped into stacked cards so the dashboard still feels clear on narrow screens.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[22px] bg-slate-50 px-4 py-4 text-sm leading-6 text-slate-600">
              Primary account is active and ready for transfers.
            </div>
            <div className="rounded-[22px] bg-slate-50 px-4 py-4 text-sm leading-6 text-slate-600">
              Available balance is highlighted separately for quick decision making.
            </div>
            <div className="rounded-[22px] bg-slate-50 px-4 py-4 text-sm leading-6 text-slate-600">
              Registered email: {profile.email}
            </div>
          </div>
        </article>

        <SectionTitleBar
          title="Account overview"
          subtitle="Account number, current balance, available balance, deposits, and withdrawals use reusable rounded cards."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {personalizedCards.map((card) => (
            <InfoCard
              key={card.label}
              label={card.label}
              value={card.value}
              note={card.note}
              tone={card.tone}
            />
          ))}
        </div>

        <SectionTitleBar
          title="Transaction history"
          subtitle="A simple responsive table keeps recent movement visible without breaking the mobile layout."
        />

        <div className="bank-card overflow-hidden rounded-[30px] bg-white">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-slate-50">
                <tr className="text-left text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  <th className="px-5 py-4 sm:px-6">Date</th>
                  <th className="px-5 py-4 sm:px-6">Description</th>
                  <th className="px-5 py-4 sm:px-6">Type</th>
                  <th className="px-5 py-4 sm:px-6">Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((transaction) => (
                  <tr key={`${transaction.date}-${transaction.description}`} className="border-t border-slate-100 text-sm">
                    <td className="px-5 py-4 text-slate-500 sm:px-6">{transaction.date}</td>
                    <td className="px-5 py-4 font-medium text-slate-950 sm:px-6">
                      {transaction.description}
                    </td>
                    <td className="px-5 py-4 text-slate-500 sm:px-6">{transaction.type}</td>
                    <td
                      className={`px-5 py-4 font-semibold sm:px-6 ${
                        transaction.tone === "success"
                          ? "text-success-green"
                          : transaction.tone === "danger"
                            ? "text-danger-red"
                            : "text-info-blue"
                      }`}
                    >
                      {transaction.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FloatingChatButton href="/contact" />
      <FloatingScrollTopButton />
    </main>
  );
}
