"use client";

import { FloatingChatButton } from "@/components/FloatingChatButton";
import { FloatingScrollTopButton } from "@/components/FloatingScrollTopButton";
import { SectionTitleBar } from "@/components/SectionTitleBar";
import { TopBanner } from "@/components/TopBanner";
import { useClientProfile } from "@/lib/client-session";
import { dashboardMenuItems, recentTransactions } from "@/lib/navigation";

export default function TransactionsPage() {
  const profile = useClientProfile();

  return (
    <main className="min-h-screen bg-page pb-24 text-surface-foreground">
      <TopBanner
        eyebrow="TRANSACTIONS"
        title="ZenithPay UK"
        subtitle="Recent credits, withdrawals, and account movements."
        menuItems={dashboardMenuItems}
        profileName={profile.fullName}
      />

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-6 sm:px-6 lg:px-8">
        <SectionTitleBar
          title="TRANSACTION HISTORY"
          subtitle="Positive balances remain green, available funds stay blue, and withdrawals stay red for faster scanning."
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="bank-card rounded-[24px] bg-white p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Deposits</p>
            <p className="mt-3 text-[1.7rem] font-semibold text-success-green">$246,880.00</p>
          </div>
          <div className="bank-card rounded-[24px] bg-white p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Available</p>
            <p className="mt-3 text-[1.7rem] font-semibold text-info-blue">$94,210.00</p>
          </div>
          <div className="bank-card rounded-[24px] bg-white p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Withdrawals</p>
            <p className="mt-3 text-[1.7rem] font-semibold text-danger-red">$18,460.00</p>
          </div>
        </div>

        <div className="bank-card overflow-hidden rounded-[28px] bg-white">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-slate-50">
                <tr className="text-left text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Description</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.concat(recentTransactions).map((transaction, index) => (
                  <tr key={`${transaction.description}-${index}`} className="border-t border-slate-100 text-sm">
                    <td className="px-5 py-4 text-slate-500">{transaction.date}</td>
                    <td className="px-5 py-4 font-medium text-slate-950">{transaction.description}</td>
                    <td className="px-5 py-4 text-slate-500">{transaction.type}</td>
                    <td
                      className={`px-5 py-4 font-semibold ${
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
