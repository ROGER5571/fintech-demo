"use client";

import Link from "next/link";
import { useState } from "react";
import { SlideMenu } from "./SlideMenu";

type MenuItem = {
  href: string;
  label: string;
};

type TopBannerProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  menuItems: MenuItem[];
  profileName: string;
};

function HamburgerButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open dashboard menu"
      className="inline-flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/10"
    >
      <span className="h-0.5 w-5 rounded-full bg-white" />
      <span className="h-0.5 w-5 rounded-full bg-white" />
      <span className="h-0.5 w-5 rounded-full bg-white" />
    </button>
  );
}

export function TopBanner({
  eyebrow,
  title,
  subtitle,
  menuItems,
  profileName,
}: TopBannerProps) {
  const [open, setOpen] = useState(false);
  const bannerBackground =
    'linear-gradient(180deg, rgba(4, 11, 24, 0.18), rgba(4, 11, 24, 0.9)), url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 900 700\'%3E%3Cdefs%3E%3ClinearGradient id=\'bg\' x1=\'0\' y1=\'0\' x2=\'1\' y2=\'1\'%3E%3Cstop stop-color=\'%23091228\'/%3E%3Cstop offset=\'1\' stop-color=\'%23173aa7\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=\'900\' height=\'700\' fill=\'url(%23bg)\'/%3E%3Cpath d=\'M0 437c102-95 199-153 323-153 124 0 230 54 357 38 75-10 142-42 220-91v316H0Z\' fill=\'%2310234e\'/%3E%3Cpath d=\'M0 327c138 16 227 70 355 48 69-12 123-42 193-70 120-48 221-58 352 18V0H0Z\' fill=\'%23ffffff\' fill-opacity=\'.05\'/%3E%3Ccircle cx=\'738\' cy=\'144\' r=\'112\' fill=\'%23ffffff\' fill-opacity=\'.07\'/%3E%3C/svg%3E")';

  return (
    <>
      <section className="relative overflow-hidden rounded-b-[38px] bg-[#040b18] px-4 pb-8 pt-5 text-white sm:px-6 lg:px-8">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: bannerBackground }}
        />
        <div className="absolute right-0 top-4 h-52 w-52 rounded-full bg-[#2c5cff]/20 blur-3xl" />

        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <div className="rounded-full border border-white/12 bg-white/[0.08] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/[0.72]">
              {eyebrow}
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-sm font-semibold">
                {profileName
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <Link
                href="/login"
                className="rounded-full border border-white/15 bg-white/10 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white"
              >
                Logout
              </Link>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/[0.07] p-6 backdrop-blur">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/[0.66]">
              {title}
            </p>
            <h1 className="mt-3 text-[2rem] font-semibold leading-[1.04] text-white sm:text-[2.35rem]">
              {subtitle}
            </h1>
            <p className="mt-5 text-[15px] leading-7 text-white/[0.78]">
              Secure mobile overview for {profileName}. Review balances, recent movement, and support access in one place.
            </p>
          </div>

          <div className="flex items-center justify-between rounded-[26px] bg-[linear-gradient(135deg,#14308f,#2f5fff)] px-5 py-4 shadow-[0_18px_34px_rgba(23,53,159,0.18)]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white">
                ZenithPay UK
              </p>
              <p className="mt-1 text-xs text-white/[0.72]">Account dashboard strip</p>
            </div>
            <HamburgerButton onClick={() => setOpen(true)} />
          </div>
        </div>
      </section>

      <SlideMenu items={menuItems} isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
