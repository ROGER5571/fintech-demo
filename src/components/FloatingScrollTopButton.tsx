"use client";

import { useEffect, useState } from "react";

export function FloatingScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 180);

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="fixed bottom-5 left-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#06101f] text-lg text-white shadow-[0_14px_30px_rgba(6,16,31,0.26)] ring-1 ring-white/10 transition duration-200 hover:-translate-y-0.5 hover:scale-[1.04] hover:shadow-[0_18px_34px_rgba(6,16,31,0.32)]"
    >
      ^
    </button>
  );
}
