"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  ExternalLink,
  Flame,
  Heart,
  Search,
  Sparkles,
  Star,
  Trophy,
  X
} from "lucide-react";
import { ParticleField } from "@/components/particle-field";
import {
  categories,
  playbooks,
  playEntries,
  scenarios,
  tools,
  trendingIds,
  type Playbook,
  type Tool
} from "@/data/playground";
import { cn, faviconUrl } from "@/lib/utils";

const favoriteKey = "ai-playground:favorites";
const categoryById = new Map(categories.map((category) => [category.id, category]));
const toolById = new Map(tools.map((tool) => [tool.id, tool]));

function ratingDots(value: number) {
  return Array.from({ length: 5 }, (_, index) => index < value);
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function matchesTool(tool: Tool, rawQuery: string) {
  const query = normalize(rawQuery);
  if (!query) return true;
  const haystack = [
    tool.name,
    tool.description,
    tool.pricing,
    tool.category,
    ...tool.tags,
    ...tool.keywords,
    categoryById.get(tool.category)?.title ?? ""
  ]
    .join(" ")
    .toLowerCase();

  if (haystack.includes(query)) return true;
  return query
    .split(/\s+/)
    .filter(Boolean)
    .every((part) => haystack.includes(part));
}

function ToolCard({
  tool,
  isFavorite,
  onToggleFavorite,
  compact = false
}: {
  tool: Tool;
  isFavorite: boolean;
  onToggleFavorite: (toolId: string) => void;
  compact?: boolean;
}) {
  const category = categoryById.get(tool.category);
  const isOpenSource = tool.tags.includes("开源");
  const visibleTags = tool.tags.filter((tag) => tag !== "开源").slice(0, 3);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.24 }}
      className={cn(
        "group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[8px] soft-border bg-white/[0.055] p-5 shadow-panel backdrop-blur-xl",
        compact && "min-h-[220px]"
      )}
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-28 bg-gradient-to-br opacity-70 blur-2xl",
          category?.accent ?? "from-mint/25 to-coral/20"
        )}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Image
            src={faviconUrl(tool.url, 96)}
            alt={`${tool.name} logo`}
            width={48}
            height={48}
            loading="lazy"
            unoptimized
            className="h-12 w-12 rounded-[8px] soft-border bg-white p-1.5"
          />
          <div className="min-w-0">
            <h3 className="truncate text-lg font-semibold text-white">{tool.name}</h3>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <p className="text-xs text-white/58">{category?.title}</p>
              {isOpenSource ? (
                <span className="rounded-full border border-mint/45 bg-mint/10 px-2 py-0.5 text-[11px] font-semibold text-mint">
                  开源
                </span>
              ) : null}
            </div>
          </div>
        </div>
        <button
          type="button"
          aria-label={isFavorite ? `取消收藏 ${tool.name}` : `收藏 ${tool.name}`}
          title={isFavorite ? "取消收藏" : "收藏"}
          onClick={() => onToggleFavorite(tool.id)}
          className={cn(
            "grid h-10 w-10 shrink-0 place-items-center rounded-full soft-border bg-white/[0.06] text-white/72 transition hover:bg-white/[0.14] hover:text-white",
            isFavorite && "border-coral/50 bg-coral/20 text-coral"
          )}
        >
          <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
        </button>
      </div>

      <p className="relative mt-5 line-clamp-3 text-sm leading-6 text-white/72">{tool.description}</p>

      <div className="relative mt-5 grid gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/[0.08] px-3 py-1 text-xs text-white/74">{tool.pricing}</span>
          {visibleTags.map((tag) => (
            <span key={tag} className="rounded-full bg-black/20 px-3 py-1 text-xs text-white/58">
              {tag}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs text-white/64">
          <div>
            <div className="mb-1.5">推荐指数</div>
            <div className="flex gap-1">
              {ratingDots(tool.recommendation).map((active, index) => (
                <Star key={index} className={cn("h-3.5 w-3.5", active ? "fill-lemon text-lemon" : "text-white/18")} />
              ))}
            </div>
          </div>
          <div>
            <div className="mb-1.5">新手指数</div>
            <div className="flex gap-1">
              {ratingDots(tool.beginner).map((active, index) => (
                <Check key={index} className={cn("h-3.5 w-3.5", active ? "text-mint" : "text-white/18")} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <a
        href={tool.url}
        target="_blank"
        rel="noreferrer"
        className="relative mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-ink transition hover:bg-mint focus:outline-none focus:ring-2 focus:ring-mint focus:ring-offset-2 focus:ring-offset-ink"
      >
        立即体验
        <ExternalLink className="h-4 w-4" />
      </a>
    </motion.article>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [activePlaybookId, setActivePlaybookId] = useState<string | null>("movie-shot");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritesLoaded, setFavoritesLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(favoriteKey);
        if (saved) setFavorites(JSON.parse(saved) as string[]);
      } catch {
        setFavorites([]);
      } finally {
        setFavoritesLoaded(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!favoritesLoaded) return;
    window.localStorage.setItem(favoriteKey, JSON.stringify(favorites));
  }, [favorites, favoritesLoaded]);

  const scenarioToolIds = useMemo(() => {
    if (!selectedScenario) return null;
    return scenarios.find((scenario) => scenario.id === selectedScenario)?.toolIds ?? null;
  }, [selectedScenario]);

  const suggestions = useMemo(() => {
    const source = new Set<string>();
    tools.forEach((tool) => {
      tool.tags.forEach((tag) => source.add(tag));
      tool.keywords.forEach((keyword) => source.add(keyword));
    });
    return Array.from(source).filter((item) => item.length <= 4).slice(0, 18);
  }, []);

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const categoryMatch = selectedCategory === "all" || tool.category === selectedCategory;
      const scenarioMatch = !scenarioToolIds || scenarioToolIds.includes(tool.id);
      return categoryMatch && scenarioMatch && matchesTool(tool, query);
    });
  }, [query, scenarioToolIds, selectedCategory]);

  const favoriteTools = useMemo(() => favorites.map((id) => toolById.get(id)).filter(Boolean) as Tool[], [favorites]);
  const trendingTools = trendingIds.map((id) => toolById.get(id)).filter(Boolean) as Tool[];
  const activePlaybook = useMemo(() => {
    if (!activePlaybookId) return null;
    return playbooks.find((item) => item.id === activePlaybookId) ?? null;
  }, [activePlaybookId]);
  const activePlaybookTools = useMemo(() => {
    if (!activePlaybook) return [];
    return activePlaybook.toolIds.map((id) => toolById.get(id)).filter(Boolean) as Tool[];
  }, [activePlaybook]);

  const toggleFavorite = (toolId: string) => {
    setFavorites((current) => (current.includes(toolId) ? current.filter((id) => id !== toolId) : [...current, toolId]));
  };

  const jumpToTools = () => {
    document.getElementById("tools")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openPlaybook = (playbook: Playbook) => {
    setActivePlaybookId(playbook.id);
    setQuery(playbook.query);
    setSelectedCategory("all");
    setSelectedScenario(null);
    window.setTimeout(() => {
      document.getElementById("playbook-result")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 0);
  };

  return (
    <main className="relative z-10 overflow-hidden">
      <section className="relative min-h-[92vh] overflow-hidden px-5 pb-16 pt-6 sm:px-7 lg:px-10">
        <div className="absolute inset-0">
          <ParticleField />
          <div className="hero-grid absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-b from-transparent to-ink" />
        </div>

        <nav className="relative mx-auto flex max-w-7xl items-center justify-between rounded-full soft-border bg-white/[0.055] px-4 py-3 backdrop-blur-2xl">
          <a href="#" className="flex items-center gap-3" aria-label="AI游乐园首页">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="font-semibold text-white">AI游乐园</span>
          </a>
          <div className="hidden items-center gap-6 text-sm text-white/62 md:flex">
            <a href="#categories" className="transition hover:text-white">
              分类
            </a>
            <a href="#recommend" className="transition hover:text-white">
              推荐
            </a>
            <a href="#tools" className="transition hover:text-white">
              工具
            </a>
            <a href="#playbooks" className="transition hover:text-white">
              玩法
            </a>
          </div>
          <button
            type="button"
            onClick={jumpToTools}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-ink transition hover:bg-mint"
          >
            <Search className="h-4 w-4" />
            探索
          </button>
        </nav>

        <div className="relative mx-auto grid max-w-7xl gap-10 pt-20 lg:grid-cols-[1fr_430px] lg:items-center lg:pt-24">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full soft-border bg-white/[0.07] px-4 py-2 text-sm text-white/72 backdrop-blur-xl">
              <Flame className="h-4 w-4 text-coral" />
              全球热门 AI 工具一站式体验
            </div>
            <h1 className="max-w-4xl text-balance text-5xl font-black leading-[1.04] text-white sm:text-6xl lg:text-7xl">
              发现AI的100种玩法
            </h1>
            <div className="mt-7 max-w-2xl space-y-2 text-xl leading-8 text-white/74 sm:text-2xl">
              <p>不会AI？</p>
              <p className="font-semibold text-white">从这里开始。</p>
              <p>点击卡片，直接进入官方工具体验。</p>
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={jumpToTools}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-semibold text-ink transition hover:bg-mint focus:outline-none focus:ring-2 focus:ring-mint focus:ring-offset-2 focus:ring-offset-ink"
              >
                立即探索
                <ArrowRight className="h-5 w-5" />
              </button>
              <a
                href="#categories"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full soft-border bg-white/[0.07] px-6 py-4 font-semibold text-white backdrop-blur-xl transition hover:bg-white/[0.14]"
              >
                浏览全部工具
                <ChevronRight className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.55 }}
            className="glass relative min-h-[520px] overflow-hidden rounded-[8px] p-5"
          >
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-mint/20 blur-3xl" />
            <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-coral/20 blur-3xl" />
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm text-white/58">本周热门AI</p>
                <h2 className="mt-1 text-2xl font-bold">Top 10</h2>
              </div>
              <Trophy className="h-7 w-7 text-lemon" />
            </div>
            <div className="relative mt-6 grid gap-3">
              {trendingTools.slice(0, 6).map((tool, index) => (
                <a
                  key={tool.id}
                  href={tool.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-[8px] soft-border bg-white/[0.06] p-3 transition hover:bg-white/[0.12]"
                >
                  <span className="w-10 text-sm font-semibold text-white/54">#{index + 1}</span>
                  <Image
                    src={faviconUrl(tool.url, 64)}
                    alt={`${tool.name} logo`}
                    width={36}
                    height={36}
                    loading="lazy"
                    unoptimized
                    className="h-9 w-9 rounded-[8px] bg-white p-1"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold text-white">{tool.name}</div>
                    <div className="truncate text-xs text-white/52">{tool.tags.join(" / ")}</div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-white/38" />
                </a>
              ))}
            </div>
            <div className="relative mt-5 grid grid-cols-3 gap-3">
              {[`${tools.length} 工具`, `${categories.length} 分类`, "0 API费"].map((item) => (
                <div key={item} className="rounded-[8px] bg-black/20 p-3 text-center text-sm text-white/72">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-5 py-12 sm:px-7 lg:px-10">
        <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-2 pr-5 sm:flex-wrap sm:overflow-visible sm:pr-0">
          {playEntries.map((entry) => {
            const Icon = entry.icon;
            return (
              <button
                key={entry.label}
                type="button"
                onClick={() => {
                  setQuery(entry.query);
                  setSelectedCategory("all");
                  setSelectedScenario(null);
                  setActivePlaybookId(null);
                  jumpToTools();
                }}
                className="group inline-flex h-12 min-w-fit shrink-0 items-center justify-center gap-2 rounded-full soft-border bg-white/[0.06] px-4 text-sm text-white/78 transition hover:bg-white hover:text-ink sm:min-w-[116px]"
              >
                <Icon className="h-4 w-4 transition group-hover:text-ink" />
                {entry.label}
              </button>
            );
          })}
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-5 py-12 sm:px-7 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-mint">分类入口</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">先选玩法，再选工具</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-white/58">每个分类都指向一个真实 AI 使用场景，适合完全不懂 AI 的新手直接开始。</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;
            const count = tools.filter((tool) => tool.category === category.id).length;
            return (
              <motion.button
                key={category.id}
                type="button"
                whileHover={{ y: -4 }}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setSelectedScenario(null);
                  setActivePlaybookId(null);
                  setQuery("");
                  jumpToTools();
                }}
                className="group relative min-h-[220px] overflow-hidden rounded-[8px] soft-border bg-white/[0.055] p-5 text-left backdrop-blur-xl transition hover:bg-white/[0.09]"
              >
                <div className={cn("absolute inset-0 bg-gradient-to-br opacity-60 blur-2xl", category.accent)} />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-[8px] bg-white text-ink">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="rounded-full bg-black/20 px-3 py-1 text-xs text-white/58">{count} 个工具</span>
                  </div>
                  <div className="mt-10">
                    <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                    <p className="mt-2 font-semibold text-white/82">{category.tagline}</p>
                    <p className="mt-3 text-sm leading-6 text-white/58">{category.description}</p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      <section id="recommend" className="mx-auto max-w-7xl px-5 py-12 sm:px-7 lg:px-10">
        <div className="mb-8">
          <p className="text-sm font-semibold text-lemon">AI推荐系统</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">我想干什么？</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-5">
          {scenarios.map((scenario) => {
            const Icon = scenario.icon;
            const active = selectedScenario === scenario.id;
            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => {
                  setSelectedScenario(active ? null : scenario.id);
                  setSelectedCategory("all");
                  setActivePlaybookId(null);
                  setQuery("");
                }}
                className={cn(
                  "min-h-[170px] rounded-[8px] soft-border bg-white/[0.055] p-5 text-left transition hover:bg-white/[0.1]",
                  active && "border-mint/60 bg-mint/10"
                )}
              >
                <Icon className={cn("h-7 w-7", active ? "text-mint" : "text-white/78")} />
                <h3 className="mt-5 text-lg font-bold text-white">{scenario.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/58">{scenario.description}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-7xl px-5 py-12 sm:px-7 lg:px-10">
        <div className="mb-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-semibold text-coral">全部工具</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">搜索、收藏、直接体验</h2>
          </div>
          <div className="w-full max-w-xl">
            <div className="flex h-14 items-center gap-3 rounded-full soft-border bg-white/[0.075] px-5 backdrop-blur-xl">
              <Search className="h-5 w-5 shrink-0 text-white/48" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索音乐、图片、视频、代码、办公、学习..."
                className="h-full min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/36"
              />
              {query ? (
                <button type="button" aria-label="清空搜索" title="清空" onClick={() => setQuery("")}>
                  <X className="h-5 w-5 text-white/52 transition hover:text-white" />
                </button>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          <button
            type="button"
              onClick={() => {
                setSelectedCategory("all");
                setActivePlaybookId(null);
              }}
            className={cn(
              "rounded-full px-4 py-2 text-sm transition",
              selectedCategory === "all" ? "bg-white text-ink" : "soft-border bg-white/[0.055] text-white/68 hover:bg-white/[0.12]"
            )}
          >
            全部
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                setSelectedCategory(category.id);
                setActivePlaybookId(null);
              }}
              className={cn(
                "rounded-full px-4 py-2 text-sm transition",
                selectedCategory === category.id ? "bg-white text-ink" : "soft-border bg-white/[0.055] text-white/68 hover:bg-white/[0.12]"
              )}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => {
                setQuery(suggestion);
                setSelectedCategory("all");
                setSelectedScenario(null);
                setActivePlaybookId(null);
              }}
              className="rounded-full bg-black/22 px-3 py-1.5 text-xs text-white/52 transition hover:bg-white/[0.1] hover:text-white"
            >
              {suggestion}
            </button>
          ))}
        </div>

        {favoriteTools.length > 0 ? (
          <div className="mb-10">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white/78">
              <Bookmark className="h-4 w-4 text-mint" />
              我的收藏
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {favoriteTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} isFavorite onToggleFavorite={toggleFavorite} compact />
              ))}
            </div>
          </div>
        ) : null}

        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="text-sm text-white/52">
            当前展示 <span className="font-semibold text-white">{filteredTools.length}</span> 个工具
          </p>
          {(selectedScenario || selectedCategory !== "all" || query) && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
                setSelectedScenario(null);
                setActivePlaybookId(null);
              }}
              className="rounded-full soft-border bg-white/[0.055] px-4 py-2 text-sm text-white/68 transition hover:bg-white/[0.12] hover:text-white"
            >
              重置筛选
            </button>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} isFavorite={favorites.includes(tool.id)} onToggleFavorite={toggleFavorite} />
          ))}
        </div>

        {filteredTools.length === 0 ? (
          <div className="rounded-[8px] soft-border bg-white/[0.055] p-10 text-center text-white/62">没有找到匹配工具，换个关键词试试。</div>
        ) : null}
      </section>

      <section id="playbooks" className="mx-auto max-w-7xl px-5 py-12 sm:px-7 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-semibold text-mint">AI玩法实验室</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">打开一个脑洞，马上开玩</h2>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-white/58">
            这里不讲概念，直接给你“能做出什么、多久能做、用哪些工具、怎么开始”。每张玩法卡片都能联动下面的工具区。
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {playbooks.map((playbook) => {
            const active = activePlaybook?.id === playbook.id;
            return (
              <button
                key={playbook.id}
                type="button"
                onClick={() => openPlaybook(playbook)}
                className={cn(
                  "group min-h-[172px] rounded-[8px] soft-border bg-white/[0.055] p-4 text-left transition hover:-translate-y-1 hover:bg-white/[0.1]",
                  active && "border-mint/60 bg-mint/10"
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-black/24 px-3 py-1 text-xs text-white/58">{playbook.time}</span>
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-xs",
                      playbook.difficulty === "入门" && "bg-mint/15 text-mint",
                      playbook.difficulty === "进阶" && "bg-lemon/15 text-lemon",
                      playbook.difficulty === "脑洞" && "bg-coral/15 text-coral"
                    )}
                  >
                    {playbook.difficulty}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold leading-6 text-white">{playbook.title}</h3>
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/58">{playbook.description}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-white/44">
                  <span>{playbook.outcome}</span>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:text-white" />
                </div>
              </button>
            );
          })}
        </div>

        {activePlaybook ? (
          <motion.div
            id="playbook-result"
            key={activePlaybook.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 rounded-[8px] soft-border bg-white/[0.07] p-6 backdrop-blur-xl"
          >
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold text-mint">当前玩法</p>
                <h3 className="mt-2 text-2xl font-bold text-white">{activePlaybook.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/64">{activePlaybook.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-black/24 px-3 py-1 text-xs text-white/62">成果：{activePlaybook.outcome}</span>
                  <span className="rounded-full bg-black/24 px-3 py-1 text-xs text-white/62">预计：{activePlaybook.time}</span>
                  <span className="rounded-full bg-black/24 px-3 py-1 text-xs text-white/62">难度：{activePlaybook.difficulty}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={jumpToTools}
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink transition hover:bg-mint"
              >
                查看匹配工具
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[8px] bg-black/20 p-5">
                <p className="text-sm font-semibold text-white/80">三步开玩</p>
                <div className="mt-4 grid gap-3">
                  {activePlaybook.steps.map((step, index) => (
                    <div key={step} className="flex gap-3 text-sm leading-6 text-white/66">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-xs font-bold text-ink">{index + 1}</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {activePlaybookTools.map((tool) => {
                  const featured = tool.id === activePlaybook.featuredToolId;
                  return (
                  <a
                    key={tool.id}
                    href={tool.url}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      "relative flex min-h-[112px] flex-col justify-between overflow-hidden rounded-[8px] soft-border bg-black/20 p-4 transition hover:bg-white/[0.1]",
                      featured && "border-lemon/70 bg-lemon/15 shadow-[0_18px_60px_rgba(250,204,21,0.16)]"
                    )}
                  >
                    {featured ? <span className="absolute right-3 top-3 rounded-full bg-lemon px-2.5 py-1 text-[11px] font-bold text-ink">最推荐</span> : null}
                    <div className="flex items-center gap-3">
                      <Image
                        src={faviconUrl(tool.url, 64)}
                        alt={`${tool.name} logo`}
                        width={32}
                        height={32}
                        loading="lazy"
                        unoptimized
                        className="h-8 w-8 rounded-[8px] bg-white p-1"
                      />
                      <span className={cn("min-w-0 truncate pr-14 font-semibold text-white", !featured && "pr-0")}>{tool.name}</span>
                    </div>
                    <span className={cn("mt-3 inline-flex items-center gap-1 text-xs", featured ? "font-semibold text-lemon" : "text-white/52")}>
                      {featured ? "首推体验" : "去官网体验"}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : null}
      </section>

      <footer className="mx-auto max-w-7xl px-5 py-10 text-sm text-white/42 sm:px-7 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p>AI游乐园只提供工具导航，不调用任何 AI 接口，不消耗站长 API 费用。</p>
          <p>© 2026 AI Playground</p>
        </div>
      </footer>
    </main>
  );
}
