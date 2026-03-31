import { FloatingChatButton } from "@/components/FloatingChatButton";
import { FloatingScrollTopButton } from "@/components/FloatingScrollTopButton";
import { MobileHero } from "@/components/MobileHero";
import { SectionTitleBar } from "@/components/SectionTitleBar";
import { highlightPanels, publicMenuItems } from "@/lib/navigation";

const servicePanels = [
  {
    title: "Dark premium presentation",
    body: "Hero sections use a dark navy image treatment with white copy so key actions remain readable on first load.",
  },
  {
    title: "Royal blue utility bars",
    body: "Section title bars separate product stories, account information, and support access with a strong banking UI rhythm.",
  },
  {
    title: "Rounded white card system",
    body: "Information panels are lightweight and calm, letting positive, available, and withdrawal amounts stand out by color.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-page pb-24 text-surface-foreground">
      <MobileHero
        eyebrow="About ZenithPay"
        title="A dark-blue mobile banking interface built for fast account review and trust."
        subtitle="This mock banking brand focuses on clear status colors, stacked mobile sections, and a visual hierarchy that feels closer to a banking app than a marketing site."
        primaryAction={{ href: "/register", label: "Create profile" }}
        secondaryAction={{ href: "/login", label: "Client login" }}
        menuItems={publicMenuItems}
        panelTitle="Design direction"
        panelBody="The interface emphasizes dark hero surfaces, white text over abstract image banners, rounded cards, and blue utility strips that organize each page into quick-reading sections."
        metrics={[
          { label: "Security cues", value: "High" },
          { label: "Mobile priority", value: "First" },
          { label: "Data style", value: "Mock only" },
        ]}
      />

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-6 sm:px-6 lg:px-8">
        <SectionTitleBar
          title="Experience principles"
          subtitle="The redesign keeps the structure tight and consistent across landing, auth, and dashboard routes."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {servicePanels.map((panel) => (
            <article
              key={panel.title}
              className="rounded-[26px] bg-white p-6 shadow-[0_24px_50px_rgba(17,24,39,0.08)]"
            >
              <h2 className="text-lg font-semibold text-slate-950">{panel.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-500">{panel.body}</p>
            </article>
          ))}
        </div>

        <SectionTitleBar
          title="What users see"
          subtitle="These supporting panels mirror the same stacked, scan-first rhythm used on the dashboard."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {highlightPanels.map((item) => (
            <article
              key={item.title}
              className="rounded-[26px] bg-[linear-gradient(135deg,#17359f,#3059f0)] p-6 text-white shadow-[0_24px_60px_rgba(23,53,159,0.22)]"
            >
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-white/[0.8]">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <FloatingChatButton href="/contact" />
      <FloatingScrollTopButton />
    </main>
  );
}
