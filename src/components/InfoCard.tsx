type InfoCardProps = {
  label: string;
  value: string;
  note?: string;
  tone?: "default" | "success" | "info" | "danger";
};

const toneMap = {
  default: "text-slate-950",
  success: "text-success-green",
  info: "text-info-blue",
  danger: "text-danger-red",
};

export function InfoCard({
  label,
  value,
  note,
  tone = "default",
}: InfoCardProps) {
  return (
    <article className="bank-card rounded-[26px] bg-white p-5 ring-1 ring-slate-100/90">
      <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-slate-400">
        {label}
      </p>
      <p className={`mt-4 text-[2rem] font-semibold leading-none sm:text-[2.15rem] ${toneMap[tone]}`}>
        {value}
      </p>
      {note ? <p className="mt-3 text-sm leading-6 text-slate-500">{note}</p> : null}
    </article>
  );
}
