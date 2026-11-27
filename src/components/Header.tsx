interface HeaderProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenSubscribe: () => void;
  isReadingArticle: boolean;
  onExitArticle: () => void;
}

export function Header({
  onNavigateSection,
  onOpenSubscribe,
  isReadingArticle,
  onExitArticle,
}: HeaderProps) {
  const handleLinkClick = (sectionId: string) => {
    if (isReadingArticle) {
      onExitArticle();
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      onNavigateSection(sectionId);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E7E2D8]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            if (isReadingArticle) {
              onExitArticle();
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
        >
          蘿蔔博物誌
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="主導覽列"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('essays')}
            className="py-2 hover:text-[#1C1917] hover:underline underline-offset-4 decoration-[#14532D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
          >
            精選專題
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('varieties')}
            className="py-2 hover:text-[#1C1917] hover:underline underline-offset-4 decoration-[#14532D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
          >
            品種圖鑑
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('culinary')}
            className="py-2 hover:text-[#1C1917] hover:underline underline-offset-4 decoration-[#14532D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
          >
            節氣料理
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('colophon')}
            className="py-2 hover:text-[#1C1917] hover:underline underline-offset-4 decoration-[#14532D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
          >
            關於本誌
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenSubscribe}
            className="px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#14532D] rounded-md hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            訂閱季刊
          </button>
        </div>
      </div>
    </header>
  );
}
