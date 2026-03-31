"use client";

import Link from "next/link";
import { useState } from "react";
import { SlideMenu } from "./SlideMenu";

type MenuItem = {
  href: string;
  label: string;
};

type Action = {
  href: string;
  label: string;
};

type HeroMetric = {
  label: string;
  value: string;
};

type MobileHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryAction: Action;
  secondaryAction: Action;
  menuItems: MenuItem[];
  panelTitle: string;
  panelBody: string;
  metrics?: HeroMetric[];
};

function HamburgerButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open navigation menu"
      className="inline-flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/10 backdrop-blur"
    >
      <span className="h-0.5 w-5 rounded-full bg-white" />
      <span className="h-0.5 w-5 rounded-full bg-white" />
      <span className="h-0.5 w-5 rounded-full bg-white" />
    </button>
  );
}

export function MobileHero({
  eyebrow,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  menuItems,
  panelTitle,
  panelBody,
  metrics = [],
}: MobileHeroProps) {
  const [open, setOpen] = useState(false);
  const bannerBackground =
    'linear-gradient(180deg, rgba(4, 11, 24, 0.2), rgba(4, 11, 24, 0.92)), url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 800 800\'%3E%3Cdefs%3E%3ClinearGradient id=\'g\' x1=\'0\' y1=\'0\' x2=\'1\' y2=\'1\'%3E%3Cstop stop-color=\'%231a3b8f\'/%3E%3Cstop offset=\'1\' stop-color=\'%230a1224\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=\'800\' height=\'800\' fill=\'url(%23g)\'/%3E%3Cpath d=\'M0 530C138 450 244 420 351 435c120 16 212 94 449 39v326H0Z\' fill=\'%23132d6b\'/%3E%3Cpath d=\'M0 465c83-31 151-47 240-31 82 15 149 56 223 66 114 16 202-26 337-109v409H0Z\' fill=\'%230f214b\'/%3E%3Ccircle cx=\'642\' cy=\'148\' r=\'118\' fill=\'%23ffffff\' fill-opacity=\'.06\'/%3E%3C/svg%3E")';

  return (
    <>
      <section className="relative overflow-hidden rounded-b-[38px] bg-[#040b18] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: bannerBackground }}
        />
        <div className="absolute -left-12 top-20 h-40 w-40 rounded-full bg-[#2948ff]/25 blur-3xl" />
        <div className="absolute right-0 top-12 h-56 w-56 rounded-full bg-white/[0.08] blur-3xl" />

        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-7 px-4 pb-10 pt-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.36em] text-white/[0.6]">
                ZenithPay UK
              </p>
              <p className="mt-1 text-sm text-white/[0.72]">Private mobile banking</p>
            </div>
            <HamburgerButton onClick={() => setOpen(true)} />
          </div>

          <div className="rounded-[30px] border border-white/10 bg-white/[0.07] p-6 backdrop-blur">
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-white/[0.68]">
              {eyebrow}
            </p>
            <h1 className="mt-3 max-w-xl text-[2.15rem] font-semibold leading-[1.02] sm:text-[2.5rem]">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-white/[0.8]">{subtitle}</p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href={primaryAction.href}
                className="bank-button px-5 py-3 text-center text-sm font-semibold"
              >
                {primaryAction.label}
              </Link>
              <Link
                href={secondaryAction.href}
                className="rounded-full border border-white/18 bg-white/[0.08] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/[0.14]"
              >
                {secondaryAction.label}
              </Link>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.04))] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.2)]">
              <div className="rounded-[26px] bg-[linear-gradient(145deg,rgba(255,255,255,0.12),rgba(255,255,255,0.03))] p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/[0.66]">
                  {panelTitle}
                </p>
                <p className="mt-3 text-[15px] leading-7 text-white/[0.8]">{panelBody}</p>
              </div>
            </div>

            {metrics.length ? (
              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[24px] border border-white/10 bg-white/[0.08] p-5 backdrop-blur shadow-[0_14px_34px_rgba(0,0,0,0.12)]"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/[0.62]">
                      {metric.label}
                    </p>
                    <p className="mt-2 text-2xl font-semibold text-white">{metric.value}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <SlideMenu items={menuItems} isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
