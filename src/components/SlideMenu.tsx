"use client";

import Link from "next/link";

type MenuItem = {
  href: string;
  label: string;
};

type SlideMenuProps = {
  items: MenuItem[];
  isOpen: boolean;
  onClose: () => void;
};

export function SlideMenu({ items, isOpen, onClose }: SlideMenuProps) {
  return (
    <>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu overlay"
        className={`fixed inset-0 z-40 bg-slate-950/70 transition-opacity duration-300 ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-hidden={!isOpen}
        className={`fixed right-0 top-0 z-50 flex h-full w-[85vw] max-w-sm flex-col bg-[#06101f] px-5 pb-8 pt-6 text-white shadow-[0_30px_90px_rgba(0,0,0,0.45)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-95"
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/55">
              ZenithPay UK
            </p>
            <h2 className="mt-2 text-xl font-semibold">Navigation</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/[0.8]"
          >
            Close
          </button>
        </div>

        <div className="mt-8 rounded-[26px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-4">
          <p className="text-sm leading-6 text-white/[0.72]">
            Quick access to onboarding, account tools, and support routes from a single mobile menu.
          </p>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-3">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
            className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold tracking-[0.04em] text-white transition duration-200 hover:translate-x-1 hover:bg-white/10"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 rounded-[24px] bg-[#1944cf] p-4">
          <p className="text-[11px] uppercase tracking-[0.25em] text-white/[0.65]">
            Support
          </p>
          <p className="mt-2 text-sm leading-6 text-white">
            Private client help is available through the floating chat action on every redesigned page.
          </p>
        </div>
      </aside>
    </>
  );
}
