type SectionTitleBarProps = {
  title: string;
  subtitle?: string;
};

export function SectionTitleBar({ title, subtitle }: SectionTitleBarProps) {
  return (
    <div className="rounded-[26px] bg-[linear-gradient(135deg,#14308f,#2f5fff)] px-5 py-4 text-white shadow-[0_18px_34px_rgba(23,53,159,0.18)]">
      <p className="text-[13px] font-semibold uppercase tracking-[0.24em]">{title}</p>
      {subtitle ? (
        <p className="mt-1.5 text-sm leading-6 text-white/[0.74]">{subtitle}</p>
      ) : null}
    </div>
  );
}
