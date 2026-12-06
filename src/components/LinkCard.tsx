import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  // mailto 링크는 새 탭을 열면 빈 탭이 남으므로 현재 탭에서 처리
  const isExternal = !link.url.startsWith("mailto:");

  return (
    <a
      href={link.url}
      onClick={onClick}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      className="relative flex w-full items-center justify-center rounded-2xl border border-white/70 bg-white/45 px-16 py-4 text-[15px] font-semibold text-stone-700 shadow-[0_4px_20px_-6px_rgba(160,90,50,0.18)] backdrop-blur-md transition duration-200 ease-out hover:bg-white/65 hover:shadow-[0_8px_24px_-6px_rgba(160,90,50,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 active:scale-[0.98] motion-reduce:transition-none"
    >
      {link.emoji && (
        <span aria-hidden="true" className="mr-2">
          {link.emoji}
        </span>
      )}
      {link.title}
      <span className="absolute right-5 text-xs font-medium tabular-nums text-stone-400">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
