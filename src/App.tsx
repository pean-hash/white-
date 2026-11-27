import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Check, Search, X } from 'lucide-react';
import {
  ARTICLES,
  ATLAS_IMAGE,
  Article,
  ArticleCategory,
  CULINARY_GUIDES,
  HERO_IMAGE,
  VARIETIES,
} from './data/radishData';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { ArticleReader } from './components/ArticleReader';
import { SubscribeModal } from './components/SubscribeModal';

type FilterOption = '全部' | ArticleCategory | '我的收藏';

const FILTER_OPTIONS: FilterOption[] = [
  '全部',
  '風土品種',
  '餐桌料理',
  '飲食文化',
  '採買保存',
  '我的收藏',
];

const BOOKMARKS_STORAGE_KEY = 'radish-journal-bookmarks-v1';

export default function App() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVarietyId, setSelectedVarietyId] = useState<string>(
    VARIETIES[0].id
  );
  const [selectedGuideId, setSelectedGuideId] = useState<string>(
    CULINARY_GUIDES[0].id
  );
  const [servingMultiplier, setServingMultiplier] = useState<1 | 2 | 4>(1);
  const [isSubscribeOpen, setIsSubscribeOpen] = useState(false);

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage errors
    }
  }, [bookmarks]);

  const toggleBookmark = (articleId: string) => {
    setBookmarks((prev) =>
      prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId]
    );
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const leadArticle = ARTICLES[0];

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchesFilter =
        activeFilter === '全部'
          ? true
          : activeFilter === '我的收藏'
          ? bookmarks.includes(article.id)
          : article.category === activeFilter;

      if (!matchesFilter) return false;
      if (!query) return true;

      return (
        article.title.toLowerCase().includes(query) ||
        article.subtitle.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.author.toLowerCase().includes(query) ||
        article.location.toLowerCase().includes(query)
      );
    });
  }, [activeFilter, searchQuery, bookmarks]);

  const activeVariety =
    VARIETIES.find((v) => v.id === selectedVarietyId) || VARIETIES[0];

  const activeGuide =
    CULINARY_GUIDES.find((g) => g.id === selectedGuideId) ||
    CULINARY_GUIDES[0];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Header
        onNavigateSection={scrollToSection}
        onOpenSubscribe={() => setIsSubscribeOpen(true)}
        isReadingArticle={Boolean(selectedArticle)}
        onExitArticle={() => setSelectedArticle(null)}
      />

      <main className="flex-1">
        {selectedArticle ? (
          <ArticleReader
            article={selectedArticle}
            allArticles={ARTICLES}
            isBookmarked={bookmarks.includes(selectedArticle.id)}
            onToggleBookmark={toggleBookmark}
            onBack={() => setSelectedArticle(null)}
            onSelectArticle={(article) => setSelectedArticle(article)}
          />
        ) : (
          <>
            {/* Tier 1: Lead Story Hero Split */}
            <section
              aria-label="封面專題"
              className="max-w-[1200px] mx-auto px-6 pt-12 pb-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                {/* Left Typographic Column */}
                <div className="lg:col-span-5 flex flex-col justify-between py-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-4">
                      <span className="font-mono">{leadArticle.issueCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadArticle.date}</span>
                    </div>

                    <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1C1917] leading-[1.2] [text-wrap:balance]">
                      {leadArticle.title}
                    </h1>

                    <p className="mt-5 text-base text-[#44403C] leading-relaxed">
                      {leadArticle.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#E7E2D8] flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(leadArticle)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FBF9F5] bg-[#14532D] rounded-md hover:bg-[#166534] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                    >
                      閱讀封面專題
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection('varieties')}
                      className="py-2 text-sm font-medium text-[#1C1917] hover:text-[#14532D] hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                    >
                      瀏覽品種圖鑑
                    </button>
                  </div>
                </div>

                {/* Right Matched-Height Editorial Image */}
                <div className="lg:col-span-7">
                  <div className="h-full min-h-[280px] sm:min-h-[360px] overflow-hidden rounded-lg border border-[#E7E2D8] bg-[#EFEAE0]">
                    <ResilientImage
                      src={HERO_IMAGE}
                      alt="冬日清晨剛從黑土拔起的白玉蘿蔔與木箱"
                      className="w-full h-full lg:h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Full-width 4-Column Botanical Index Strip below Hero */}
              <div className="mt-10 pt-6 border-t border-b border-[#E7E2D8] py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <div className="text-xs text-[#57534E] mb-1">植物學分類</div>
                  <div className="font-serif italic text-base font-medium text-[#1C1917]">
                    Raphanus sativus
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#57534E] mb-1">台灣冬令產季</div>
                  <div className="text-base font-medium text-[#1C1917] tabular-nums">
                    11 月 — 翌年 3 月
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#57534E] mb-1">鮮根含水率</div>
                  <div className="font-mono text-base font-medium text-[#1C1917] tabular-nums">
                    94.6 %
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#57534E] mb-1">本期收錄專題</div>
                  <div className="text-base font-medium text-[#1C1917] tabular-nums">
                    {ARTICLES.length} 篇田野長文
                  </div>
                </div>
              </div>
            </section>

            {/* Tier 2: Editorial Blog Archive & Category Filter */}
            <section
              id="essays"
              aria-labelledby="essays-heading"
              className="max-w-[1200px] mx-auto px-6 py-16"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E7E2D8]">
                <div>
                  <div className="text-xs text-[#57534E] mb-2">
                    田野筆記 · 飲食科學 · 市場指南
                  </div>
                  <h2
                    id="essays-heading"
                    className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]"
                  >
                    01. 精選專題與網誌文章
                  </h2>
                </div>

                {/* Search Input */}
                <div className="relative w-full md:w-72 shrink-0">
                  <Search
                    className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.75}
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜尋標題、作者或關鍵字…"
                    aria-label="搜尋網誌文章"
                    className="w-full pl-9 pr-9 py-2 text-sm bg-white border border-[#D6CEBE] rounded-md text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#14532D]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="清除搜尋字詞"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#1C1917] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" strokeWidth={2} />
                    </button>
                  )}
                </div>
              </div>

              {/* Interactive Category Filter Segmented Bar */}
              <div
                role="tablist"
                aria-label="文章分類篩選"
                className="mt-6 flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EFE7] rounded-lg w-fit max-w-full"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeFilter === option;
                  const label =
                    option === '我的收藏'
                      ? `我的收藏 (${bookmarks.length})`
                      : option;
                  return (
                    <button
                      key={option}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveFilter(option)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                        isActive
                          ? 'bg-white text-[#1C1917] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Article Grid */}
              {filteredArticles.length === 0 ? (
                <div className="mt-10 py-16 px-6 text-center border border-[#E7E2D8] rounded-lg bg-[#F3EFE7]/50">
                  <p className="font-serif text-lg text-[#1C1917] mb-2">
                    {activeFilter === '我的收藏'
                      ? '目前尚未收藏任何專題文章'
                      : '找不到符合條件的文章'}
                  </p>
                  <p className="text-sm text-[#57534E] mb-6">
                    {activeFilter === '我的收藏'
                      ? '點擊文章卡片或閱讀頁面的書籤圖示，即可將喜歡的篇目收進閱讀清單。'
                      : '請嘗試切換分類標籤或清除搜尋關鍵字。'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFilter('全部');
                      setSearchQuery('');
                    }}
                    className="px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#14532D] rounded-md hover:bg-[#166534] transition-colors cursor-pointer"
                  >
                    重設篩選條件
                  </button>
                </div>
              ) : (
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredArticles.map((article) => {
                    const isSaved = bookmarks.includes(article.id);
                    return (
                      <article
                        key={article.id}
                        className="group flex flex-col justify-between bg-[#FBF9F5] border border-[#E7E2D8] rounded-lg overflow-hidden hover:border-[#C6BEB0] transition-colors"
                      >
                        <div>
                          <button
                            type="button"
                            onClick={() => setSelectedArticle(article)}
                            className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#14532D]"
                          >
                            <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEAE0] border-b border-[#E7E2D8]">
                              <ResilientImage
                                src={article.image}
                                alt={article.title}
                                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                              />
                            </div>
                          </button>

                          <div className="p-6 pb-4">
                            {/* Unboxed Metadata with typographic separators */}
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-3">
                              <span className="font-medium text-[#14532D]">
                                {article.category}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{article.date}</span>
                              <span aria-hidden="true">·</span>
                              <span>{article.readTime}</span>
                            </div>

                            <button
                              type="button"
                              onClick={() => setSelectedArticle(article)}
                              className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                            >
                              <h3 className="font-serif text-xl font-bold text-[#1C1917] leading-snug group-hover:text-[#14532D] transition-colors [text-wrap:balance]">
                                {article.title}
                              </h3>
                            </button>

                            <p className="mt-3 text-sm text-[#57534E] leading-relaxed line-clamp-3">
                              {article.excerpt}
                            </p>
                          </div>
                        </div>

                        <div className="px-6 py-4 border-t border-[#EFEAE0] flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => setSelectedArticle(article)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1917] hover:text-[#14532D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            閱讀全文
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleBookmark(article.id)}
                            aria-label={
                              isSaved
                                ? `從收藏移除「${article.title}」`
                                : `收藏「${article.title}」`
                            }
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                              isSaved
                                ? 'text-[#14532D] bg-[#14532D]/10 font-medium'
                                : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#F3EFE7]'
                            }`}
                          >
                            {isSaved ? (
                              <>
                                <Check className="w-3.5 h-3.5" strokeWidth={2} />
                                已收藏
                              </>
                            ) : (
                              <>
                                <Bookmark
                                  className="w-3.5 h-3.5"
                                  strokeWidth={1.75}
                                />
                                收藏
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Tier 3: Botanical Variety Atlas */}
            <section
              id="varieties"
              aria-labelledby="varieties-heading"
              className="bg-[#F3EFE7] border-y border-[#E7E2D8] py-20"
            >
              <div className="max-w-[1200px] mx-auto px-6">
                <div className="pb-8 border-b border-[#DED7C8]">
                  <div className="text-xs text-[#57534E] mb-2">
                    標本典藏 · 風味光譜 · 料理適性
                  </div>
                  <h2
                    id="varieties-heading"
                    className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]"
                  >
                    02. 蘿蔔品種博物圖鑑
                  </h2>
                </div>

                <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  {/* Left: Botanical Specimen Plate & Selector */}
                  <div className="lg:col-span-5 space-y-6">
                    <figure>
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#DED7C8] bg-[#EFEAE0]">
                        <ResilientImage
                          src={ATLAS_IMAGE}
                          alt="四種典型蘿蔔品種標本平拍圖鑑"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <figcaption className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                        圖版 A — 常見食用蘿蔔標本平拍：長形白玉、圓白蘿蔔、紅皮櫻桃與紫心西瓜蘿蔔。
                      </figcaption>
                    </figure>

                    <div
                      role="tablist"
                      aria-label="選擇蘿蔔品種標本"
                      className="border border-[#DED7C8] rounded-lg overflow-hidden bg-[#FBF9F5] divide-y divide-[#E7E2D8]"
                    >
                      {VARIETIES.map((variety) => {
                        const isSelected = variety.id === activeVariety.id;
                        return (
                          <button
                            key={variety.id}
                            role="tab"
                            aria-selected={isSelected}
                            type="button"
                            onClick={() => setSelectedVarietyId(variety.id)}
                            className={`w-full text-left px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#14532D] ${
                              isSelected
                                ? 'bg-[#14532D] text-[#FBF9F5]'
                                : 'hover:bg-[#F3EFE7] text-[#1C1917]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2.5">
                                <span
                                  className={`font-mono text-xs tabular-nums ${
                                    isSelected
                                      ? 'text-[#D6CEBE]'
                                      : 'text-[#57534E]'
                                  }`}
                                >
                                  {variety.accession}
                                </span>
                                <span className="font-serif font-bold text-base truncate">
                                  {variety.name}
                                </span>
                              </div>
                              <div
                                className={`text-xs mt-1 truncate ${
                                  isSelected
                                    ? 'text-[#E7E2D8]'
                                    : 'text-[#57534E]'
                                }`}
                              >
                                {variety.origin} · {variety.season}
                              </div>
                            </div>
                            <ArrowRight
                              className={`w-4 h-4 shrink-0 ${
                                isSelected
                                  ? 'text-[#FBF9F5]'
                                  : 'text-[#A8A29E]'
                              }`}
                              strokeWidth={1.75}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Museum Accession Detail Ledger */}
                  <div className="lg:col-span-7 bg-[#FBF9F5] border border-[#DED7C8] rounded-lg p-6 sm:p-8">
                    <div className="pb-6 border-b border-[#E7E2D8]">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-2">
                        <span className="font-mono tabular-nums">
                          {activeVariety.accession}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="italic font-serif">
                          {activeVariety.scientificName}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
                        {activeVariety.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#57534E]">
                        別稱：{activeVariety.alias}
                      </p>
                      <p className="mt-4 text-sm sm:text-base text-[#292524] leading-relaxed">
                        {activeVariety.summary}
                      </p>
                    </div>

                    {/* Taste & Texture Quantitative Meters */}
                    <div className="py-6 border-b border-[#E7E2D8] grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {[
                        { label: '清甜度', value: activeVariety.sweetness },
                        { label: '爽脆度', value: activeVariety.crispness },
                        { label: '辛辣感', value: activeVariety.pungency },
                      ].map((metric) => (
                        <div key={metric.label}>
                          <div className="flex items-baseline justify-between mb-2">
                            <span className="text-xs font-medium text-[#57534E]">
                              {metric.label}
                            </span>
                            <span className="font-mono text-xs font-medium text-[#1C1917] tabular-nums">
                              {metric.value} / 10
                            </span>
                          </div>
                          <div className="h-1.5 w-full bg-[#EFEAE0] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#14532D] transition-all duration-300"
                              style={{ width: `${metric.value * 10}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Definition List Accession Metadata */}
                    <dl className="divide-y divide-[#EFEAE0] text-sm">
                      <div className="py-3.5 grid grid-cols-3 gap-4">
                        <dt className="text-[#57534E]">主要產地</dt>
                        <dd className="col-span-2 text-[#1C1917] font-medium">
                          {activeVariety.origin}
                        </dd>
                      </div>
                      <div className="py-3.5 grid grid-cols-3 gap-4">
                        <dt className="text-[#57534E]">盛產季節</dt>
                        <dd className="col-span-2 text-[#1C1917] tabular-nums">
                          {activeVariety.season}
                        </dd>
                      </div>
                      <div className="py-3.5 grid grid-cols-3 gap-4">
                        <dt className="text-[#57534E]">適栽土壤</dt>
                        <dd className="col-span-2 text-[#1C1917]">
                          {activeVariety.soilType}
                        </dd>
                      </div>
                      <div className="py-3.5 grid grid-cols-3 gap-4">
                        <dt className="text-[#57534E]">標準規格</dt>
                        <dd className="col-span-2 font-mono text-xs sm:text-sm text-[#1C1917] tabular-nums">
                          長度 {activeVariety.lengthCm} · 單重{' '}
                          {activeVariety.weightG}
                        </dd>
                      </div>
                      <div className="py-3.5 grid grid-cols-3 gap-4">
                        <dt className="text-[#57534E]">推薦料理</dt>
                        <dd className="col-span-2 text-[#1C1917]">
                          {activeVariety.culinaryPairings.join(' · ')}
                        </dd>
                      </div>
                      <div className="pt-4 pb-1 grid grid-cols-3 gap-4">
                        <dt className="text-[#57534E]">植物誌考據</dt>
                        <dd className="col-span-2 text-[#44403C] leading-relaxed text-xs sm:text-sm">
                          {activeVariety.botanicalNote}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </section>

            {/* Culinary & Preservation Workshop */}
            <section
              id="culinary"
              aria-labelledby="culinary-heading"
              className="max-w-[1200px] mx-auto px-6 py-20"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E7E2D8]">
                <div>
                  <div className="text-xs text-[#57534E] mb-2">
                    廚房實驗室 · 比例換算
                  </div>
                  <h2
                    id="culinary-heading"
                    className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]"
                  >
                    03. 節氣料理與風土保存
                  </h2>
                </div>

                {/* Recipe Selector Tabs */}
                <div
                  role="tablist"
                  aria-label="選擇料理配方"
                  className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EFE7] rounded-lg w-fit"
                >
                  {CULINARY_GUIDES.map((guide) => {
                    const isActive = guide.id === activeGuide.id;
                    return (
                      <button
                        key={guide.id}
                        role="tab"
                        aria-selected={isActive}
                        type="button"
                        onClick={() => setSelectedGuideId(guide.id)}
                        className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                          isActive
                            ? 'bg-white text-[#1C1917] shadow-xs'
                            : 'text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        {guide.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Left: Photo + Scalable Ingredient Ledger */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E7E2D8] bg-[#EFEAE0]">
                    <ResilientImage
                      src={activeGuide.image}
                      alt={activeGuide.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 bg-[#F3EFE7] border border-[#E7E2D8] rounded-lg">
                    <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#DED7C8]">
                      <div>
                        <h3 className="font-serif text-lg font-bold text-[#1C1917]">
                          食材秤重清單
                        </h3>
                        <p className="text-xs text-[#57534E] mt-0.5">
                          基準：{activeGuide.baseServingsLabel}
                        </p>
                      </div>

                      {/* Serving Multiplier Control */}
                      <div
                        role="group"
                        aria-label="份量倍率調整"
                        className="flex items-center gap-1 p-1 bg-[#E7E2D8] rounded-md"
                      >
                        {([1, 2, 4] as const).map((mult) => (
                          <button
                            key={mult}
                            type="button"
                            onClick={() => setServingMultiplier(mult)}
                            className={`px-2.5 py-1 text-xs font-mono font-medium rounded transition-colors cursor-pointer tabular-nums whitespace-nowrap shrink-0 ${
                              servingMultiplier === mult
                                ? 'bg-white text-[#1C1917] shadow-xs'
                                : 'text-[#57534E] hover:text-[#1C1917]'
                            }`}
                          >
                            {mult}×
                          </button>
                        ))}
                      </div>
                    </div>

                    <ul className="mt-4 divide-y divide-[#DED7C8] text-sm">
                      {activeGuide.ingredients.map((ing) => (
                        <li
                          key={ing.name}
                          className="py-3 flex items-baseline justify-between gap-4"
                        >
                          <div>
                            <div className="text-[#1C1917] font-medium">
                              {ing.name}
                            </div>
                            {ing.note && (
                              <div className="text-xs text-[#57534E] mt-0.5">
                                {ing.note}
                              </div>
                            )}
                          </div>
                          <div className="font-mono text-sm font-medium text-[#14532D] tabular-nums whitespace-nowrap shrink-0">
                            {ing.amount * servingMultiplier} {ing.unit}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right: Narrative + Numbered Cooking Steps */}
                <div className="lg:col-span-7">
                  <div className="pb-6 border-b border-[#E7E2D8]">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-2">
                      <span className="font-mono">{activeGuide.indexLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>備料 {activeGuide.prepTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>烹調 {activeGuide.cookTime}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
                      {activeGuide.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#57534E]">
                      {activeGuide.subtitle}
                    </p>
                    <p className="mt-4 text-sm sm:text-base text-[#292524] leading-relaxed max-w-prose">
                      {activeGuide.description}
                    </p>
                    <div className="mt-4 text-xs text-[#44403C]">
                      建議選用品種：{activeGuide.recommendedVariety}
                    </div>
                  </div>

                  <ol className="mt-8 space-y-6">
                    {activeGuide.steps.map((step, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-5 pb-6 border-b border-[#EFEAE0] last:border-b-0"
                      >
                        <span className="font-mono text-sm font-medium text-[#14532D] pt-0.5 tabular-nums shrink-0">
                          {String(index + 1).padStart(2, '0')}.
                        </span>
                        <p className="text-base leading-relaxed text-[#292524] max-w-prose">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>

            {/* Editorial Manifesto & Colophon */}
            <section
              id="colophon"
              aria-labelledby="colophon-heading"
              className="border-t border-[#E7E2D8] bg-[#F3EFE7]/60 py-16"
            >
              <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-5">
                  <div className="text-xs text-[#57534E] mb-2">關於本誌</div>
                  <h2
                    id="colophon-heading"
                    className="font-serif text-2xl font-bold text-[#1C1917]"
                  >
                    寫給泥土與灶台之間的一株根莖
                  </h2>
                </div>
                <div className="lg:col-span-7 space-y-4 text-sm sm:text-base leading-relaxed text-[#44403C] max-w-prose">
                  <p>
                    《蘿蔔博物誌》是一份專注於蘿蔔屬（<em>Raphanus sativus</em>）植物風土、採後科學與家庭飲食文化的獨立數位刊物。我們相信日常餐桌上最謙卑的根莖作物，往往承載著最深厚的地域記憶與時間智慧。
                  </p>
                  <p>
                    每一篇田野專題皆由編輯團隊實地走訪產地農園、傳統市場與地方實驗廚房採集紀錄，期待讓讀者在下一次提筆買菜、起鍋燉湯時，能多一份對土地與季節的感知。
                  </p>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Quiet Archival Footer */}
      <footer className="border-t border-[#E7E2D8] bg-[#FBF9F5] py-10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-[#57534E]">
          <div>
            <span className="font-serif font-bold text-sm text-[#1C1917] mr-3">
              蘿蔔博物誌
            </span>
            <span>© 2026 蘿蔔博物誌編輯室 · 冬季刊行本</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => {
                setSelectedArticle(null);
                setTimeout(() => scrollToSection('essays'), 50);
              }}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              精選專題
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedArticle(null);
                setTimeout(() => scrollToSection('varieties'), 50);
              }}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              品種圖鑑
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedArticle(null);
                setTimeout(() => scrollToSection('culinary'), 50);
              }}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              節氣料理
            </button>
            <button
              type="button"
              onClick={() => setIsSubscribeOpen(true)}
              className="text-[#14532D] font-medium hover:underline underline-offset-4 cursor-pointer"
            >
              訂閱季節通訊
            </button>
          </div>
        </div>
      </footer>

      <SubscribeModal
        isOpen={isSubscribeOpen}
        onClose={() => setIsSubscribeOpen(false)}
      />
    </div>
  );
}
