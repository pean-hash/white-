import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check } from 'lucide-react';
import { Article } from '../data/radishData';
import { ResilientImage } from './ResilientImage';

interface ArticleReaderProps {
  article: Article;
  allArticles: Article[];
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onBack: () => void;
  onSelectArticle: (article: Article) => void;
}

export function ArticleReader({
  article,
  allArticles,
  isBookmarked,
  onToggleBookmark,
  onBack,
  onSelectArticle,
}: ArticleReaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const progress = Math.min(
        100,
        Math.max(0, (window.scrollY / totalHeight) * 100)
      );
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.id]);

  const currentIndex = allArticles.findIndex((a) => a.id === article.id);
  const prevArticle = currentIndex > 0 ? allArticles[currentIndex - 1] : null;
  const nextArticle =
    currentIndex >= 0 && currentIndex < allArticles.length - 1
      ? allArticles[currentIndex + 1]
      : null;

  const handleCopyCitation = async () => {
    const citation = `${article.author}，〈${article.title}〉，《蘿蔔博物誌》，${article.date}。`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2000);
    } catch {
      setCopiedNotice(false);
    }
  };

  return (
    <div className="relative pb-24">
      {/* Thin editorial reading progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-0.5 bg-[#E7E2D8] z-20"
      >
        <div
          className="h-full bg-[#14532D] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      <div className="max-w-[1140px] mx-auto px-6 pt-10">
        {/* Back navigation bar */}
        <div className="flex items-center justify-between gap-4 pb-8 border-b border-[#E7E2D8]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
            返回專題總覽
          </button>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onToggleBookmark(article.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                isBookmarked
                  ? 'bg-[#14532D] text-[#FBF9F5] border-[#14532D]'
                  : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
              }`}
            >
              {isBookmarked ? (
                <>
                  <Check className="w-3.5 h-3.5" strokeWidth={2} />
                  已加入收藏
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5" strokeWidth={1.75} />
                  加入收藏
                </>
              )}
            </button>
          </div>
        </div>

        {/* Essay Header */}
        <header className="pt-10 pb-10 border-b border-[#E7E2D8]">
          <div className="flex flex-wrap items-center gap-2 text-xs tracking-wider text-[#57534E] mb-4">
            <span className="font-mono">{article.issueCode}</span>
            <span aria-hidden="true">·</span>
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1917] leading-tight max-w-4xl [text-wrap:balance]">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#57534E] leading-relaxed max-w-3xl">
            {article.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-[#44403C]">
            <span>文／{article.author}</span>
            <span aria-hidden="true" className="text-[#A8A29E]">
              ·
            </span>
            <span>採集地／{article.location}</span>
          </div>
        </header>

        {/* Featured Figure */}
        <figure className="mt-10">
          <div className="aspect-video w-full overflow-hidden rounded-lg bg-[#EFEAE0] border border-[#E7E2D8]">
            <ResilientImage
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-xs font-serif italic text-[#57534E]">
            {article.imageCaption}
          </figcaption>
        </figure>

        {/* Asymmetric 70/30 Reading Canvas */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Essay Column (70%) */}
          <article className="lg:col-span-8 max-w-prose">
            <div className="space-y-6 text-base sm:text-[17px] leading-[1.85] text-[#292524]">
              {article.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'editorial-dropcap' : undefined}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Pull Quote (top & bottom hairline dividers, no thick left border) */}
            <blockquote className="my-12 py-8 border-y border-[#D6CEBE] text-center">
              <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#1C1917] [text-wrap:balance]">
                {article.pullQuote}
              </p>
            </blockquote>

            {/* Footnotes */}
            {article.footnotes.length > 0 && (
              <section
                aria-label="參考文獻與註釋"
                className="mt-12 pt-8 border-t border-[#E7E2D8]"
              >
                <h2 className="text-xs font-medium tracking-widest text-[#57534E] mb-4">
                  參考文獻與資料出處
                </h2>
                <ol className="space-y-2 text-xs leading-relaxed text-[#57534E]">
                  {article.footnotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ol>
              </section>
            )}
          </article>

          {/* Margin Notes Sidebar (30%) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="p-6 bg-[#F3EFE7] rounded-lg border border-[#E7E2D8]">
              <h2 className="font-serif text-base font-bold text-[#1C1917] pb-3 border-b border-[#E2DCCE]">
                編者田野旁註
              </h2>
              <div className="mt-4 space-y-5">
                {article.marginNotes.map((mn) => (
                  <div key={mn.id}>
                    <div className="text-xs font-medium text-[#14532D] mb-1">
                      {mn.label}
                    </div>
                    <p className="text-sm leading-relaxed text-[#44403C]">
                      {mn.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-[#FBF9F5] rounded-lg border border-[#E7E2D8]">
              <h2 className="font-serif text-base font-bold text-[#1C1917] pb-3 border-b border-[#E7E2D8]">
                篇目典藏資訊
              </h2>
              <dl className="mt-4 space-y-3 text-xs">
                <div className="flex justify-between gap-4 py-1 border-b border-[#EFEAE0]">
                  <dt className="text-[#57534E]">收錄期別</dt>
                  <dd className="font-mono text-[#1C1917] tabular-nums">
                    {article.issueCode.split('·')[0].trim()}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-1 border-b border-[#EFEAE0]">
                  <dt className="text-[#57534E]">專題分類</dt>
                  <dd className="text-[#1C1917]">{article.category}</dd>
                </div>
                <div className="flex justify-between gap-4 py-1 border-b border-[#EFEAE0]">
                  <dt className="text-[#57534E]">發表日期</dt>
                  <dd className="text-[#1C1917] tabular-nums">{article.date}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={handleCopyCitation}
                className="mt-5 w-full px-4 py-2 text-xs font-medium text-[#1C1917] bg-[#F3EFE7] hover:bg-[#EAE3D5] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                {copiedNotice ? '已複製引用格式' : '複製本文引用格式'}
              </button>
            </div>
          </aside>
        </div>

        {/* Previous / Next Article Navigation */}
        <nav
          aria-label="上下篇專題"
          className="mt-16 pt-10 border-t border-[#E7E2D8] grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {prevArticle ? (
            <button
              type="button"
              onClick={() => onSelectArticle(prevArticle)}
              className="group text-left p-6 rounded-lg border border-[#E7E2D8] bg-[#FBF9F5] hover:bg-[#F3EFE7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <div className="inline-flex items-center gap-1.5 text-xs text-[#57534E] mb-2">
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
                上一篇專題
              </div>
              <div className="font-serif text-lg font-bold text-[#1C1917] group-hover:text-[#14532D] transition-colors">
                {prevArticle.title}
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextArticle ? (
            <button
              type="button"
              onClick={() => onSelectArticle(nextArticle)}
              className="group text-left md:text-right p-6 rounded-lg border border-[#E7E2D8] bg-[#FBF9F5] hover:bg-[#F3EFE7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <div className="inline-flex items-center gap-1.5 text-xs text-[#57534E] mb-2">
                下一篇專題
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </div>
              <div className="font-serif text-lg font-bold text-[#1C1917] group-hover:text-[#14532D] transition-colors">
                {nextArticle.title}
              </div>
            </button>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </div>
  );
}
