import Link from "next/link";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { FloatingScrollTopButton } from "@/components/FloatingScrollTopButton";
import { InfoCard } from "@/components/InfoCard";
import { MobileHero } from "@/components/MobileHero";
import { SectionTitleBar } from "@/components/SectionTitleBar";
import {
  highlightPanels,
  publicMenuItems,
  showcaseMetrics,
} from "@/lib/navigation";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-page pb-24 text-surface-foreground">
      <MobileHero
        eyebrow="Digital banking"
        title="Banking that reads clearly on mobile and feels premium from the first screen."
        subtitle="ZenithPay UK presents balances, onboarding, support, and account movement through dark navy hero banners, blue utility panels, and rounded white cards."
        primaryAction={{ href: "/register", label: "Open account" }}
        secondaryAction={{ href: "/login", label: "Sign in" }}
        menuItems={publicMenuItems}
        panelTitle="Banking preview"
        panelBody="Mock account content is arranged for stacked mobile use first, with strong contrast between hero banners, section bars, and the white data cards below."
        metrics={[
          { label: "Clients onboarded", value: "12.4K" },
          { label: "Support response", value: "< 3 min" },
          { label: "Active currencies", value: "09" },
        ]}
      />

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-6 sm:px-6 lg:px-8">
        <SectionTitleBar
          title="At a glance"
          subtitle="Core mock balance states use the same color logic as the dashboard."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {showcaseMetrics.map((item) => (
            <InfoCard
              key={item.label}
              label={item.label}
              value={item.value}
              note={item.note}
              tone={item.tone}
            />
          ))}
        </div>

        <SectionTitleBar
          title="Mobile-first sections"
          subtitle="Every block stacks cleanly on smaller screens, then expands into wider panels when space allows."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-[28px] bg-white p-6 shadow-[0_24px_50px_rgba(17,24,39,0.08)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
              Why this layout
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight text-slate-950">
              White cards sit over soft blue page space while dark hero banners lead each route.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              The structure mirrors a modern mobile banking app: compact navigation, strong status colors, clear section breaks, and quick access to authentication flows.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="rounded-full bg-panel-blue px-5 py-3 text-center text-sm font-semibold text-white"
              >
                View dashboard
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-slate-200 px-5 py-3 text-center text-sm font-semibold text-slate-900"
              >
                About ZenithPay
              </Link>
            </div>
          </article>

          <div className="grid gap-4">
            {highlightPanels.map((item) => (
              <article
                key={item.title}
                className="rounded-[26px] bg-[linear-gradient(135deg,#17359f,#3059f0)] p-5 text-white shadow-[0_24px_60px_rgba(23,53,159,0.22)]"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/[0.8]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FloatingChatButton href="/contact" />
      <FloatingScrollTopButton />
    </main>
  );
}
