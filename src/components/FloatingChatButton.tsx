import Link from "next/link";

type FloatingChatButtonProps = {
  href: string;
};

export function FloatingChatButton({ href }: FloatingChatButtonProps) {
  return (
    <Link
      href={href}
      aria-label="Open support chat"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(180deg,#2c5cff,#1d39bf)] text-white shadow-[0_18px_36px_rgba(33,79,255,0.28)] ring-1 ring-white/20 transition duration-200 hover:-translate-y-0.5 hover:scale-[1.04] hover:shadow-[0_24px_42px_rgba(33,79,255,0.34)]"
    >
      <span className="text-xl leading-none">...</span>
    </Link>
  );
}
