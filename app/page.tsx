"use client";

import { useState, FormEvent } from "react";
import {
  Sparkles,
  Store,
  Tag,
  DollarSign,
  Lightbulb,
  Loader2,
  AlertCircle,
  FileText,
} from "lucide-react";
import { CopyCard, ResultSection } from "@/components/CopyCard";
import { STORE_TYPES, type GeneratedCopy, type StoreType } from "@/lib/types";

export default function HomePage() {
  const [storeType, setStoreType] = useState<StoreType>("餐饮");
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [sellingPoints, setSellingPoints] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GeneratedCopy | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeType,
          productName,
          price: price || undefined,
          sellingPoints: sellingPoints || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "生成失败");
      setResult(data as GeneratedCopy);
    } catch (err) {
      setError(err instanceof Error ? err.message : "生成失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-brand-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-800">
              <FileText className="h-[18px] w-[18px] text-white" strokeWidth={2} />
            </div>
            <div>
              <h1 className="text-base font-semibold tracking-tight text-brand-900">
                爆款文案
              </h1>
              <p className="text-xs text-brand-400">本地生活电商 AI 文案引擎</p>
            </div>
          </div>
          <span className="hidden rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 sm:inline-block">
            美团 · 大众点评 · 小红书
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid gap-8 lg:grid-cols-[380px_1fr] lg:gap-10">
          {/* Input Panel */}
          <aside>
            <div className="sticky top-8 space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-brand-900">
                  填写店铺信息
                </h2>
                <p className="mt-1 text-sm text-brand-400">
                  输入基本信息，AI 将生成多平台适配文案
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Store Type */}
                <div className="space-y-2">
                  <label
                    htmlFor="storeType"
                    className="flex items-center gap-1.5 text-sm font-medium text-brand-700"
                  >
                    <Store className="h-4 w-4 text-brand-400" />
                    店铺类型
                    <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="storeType"
                    value={storeType}
                    onChange={(e) => setStoreType(e.target.value as StoreType)}
                    className="w-full appearance-none rounded-lg border border-brand-200 bg-white px-3.5 py-2.5 text-sm text-brand-900 shadow-card outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                  >
                    {STORE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Product Name */}
                <div className="space-y-2">
                  <label
                    htmlFor="productName"
                    className="flex items-center gap-1.5 text-sm font-medium text-brand-700"
                  >
                    <Tag className="h-4 w-4 text-brand-400" />
                    商品 / 套餐 / 主推项目
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="productName"
                    type="text"
                    required
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="例：双人豪华火锅套餐、深层清洁护理"
                    className="w-full rounded-lg border border-brand-200 bg-white px-3.5 py-2.5 text-sm text-brand-900 placeholder:text-brand-300 shadow-card outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                  />
                </div>

                {/* Price */}
                <div className="space-y-2">
                  <label
                    htmlFor="price"
                    className="flex items-center gap-1.5 text-sm font-medium text-brand-700"
                  >
                    <DollarSign className="h-4 w-4 text-brand-400" />
                    价格
                    <span className="text-xs font-normal text-brand-300">
                      选填
                    </span>
                  </label>
                  <input
                    id="price"
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="例：¥128、限时 99 元"
                    className="w-full rounded-lg border border-brand-200 bg-white px-3.5 py-2.5 text-sm text-brand-900 placeholder:text-brand-300 shadow-card outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                  />
                </div>

                {/* Selling Points */}
                <div className="space-y-2">
                  <label
                    htmlFor="sellingPoints"
                    className="flex items-center gap-1.5 text-sm font-medium text-brand-700"
                  >
                    <Lightbulb className="h-4 w-4 text-brand-400" />
                    卖点
                    <span className="text-xs font-normal text-brand-300">
                      选填
                    </span>
                  </label>
                  <textarea
                    id="sellingPoints"
                    value={sellingPoints}
                    onChange={(e) => setSellingPoints(e.target.value)}
                    placeholder="例：新鲜食材、环境优雅、技师10年经验..."
                    rows={3}
                    className="w-full resize-none rounded-lg border border-brand-200 bg-white px-3.5 py-2.5 text-sm text-brand-900 placeholder:text-brand-300 shadow-card outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || !productName.trim()}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-800 px-4 py-3 text-sm font-semibold text-white shadow-elevated transition-all hover:bg-brand-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      正在生成...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      生成爆款文案
                    </>
                  )}
                </button>
              </form>
            </div>
          </aside>

          {/* Output Panel */}
          <div className="min-h-[480px]">
            {error && (
              <div className="mb-6 flex items-start gap-3 rounded-lg border border-red-100 bg-red-50 px-4 py-3">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {loading && (
              <div className="flex h-full min-h-[480px] flex-col items-center justify-center rounded-xl border border-dashed border-brand-200 bg-white/60">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative">
                    <div className="h-12 w-12 rounded-full border-2 border-brand-100" />
                    <div className="absolute inset-0 h-12 w-12 animate-spin rounded-full border-2 border-transparent border-t-brand-600" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-brand-700">
                      AI 正在撰写文案
                    </p>
                    <p className="mt-1 text-xs text-brand-400">
                      通常需要 10–20 秒
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex h-full min-h-[480px] flex-col items-center justify-center rounded-xl border border-dashed border-brand-200 bg-white/60 px-8 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50">
                  <Sparkles className="h-6 w-6 text-brand-400" />
                </div>
                <p className="text-sm font-medium text-brand-600">
                  填写左侧信息，点击生成
                </p>
                <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-brand-400">
                  将自动生成美团、大众点评、小红书三平台标题，以及卖点提炼与种草文案
                </p>
              </div>
            )}

            {result && !loading && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-brand-900">
                    生成结果
                  </h2>
                  <span className="text-xs text-brand-400">
                    点击各卡片右上角即可复制
                  </span>
                </div>

                <ResultSection
                  title="平台标题"
                  description="三种风格，可直接用于各平台商品标题"
                >
                  <CopyCard
                    badge="美团"
                    label="性价比 · 套餐感"
                    content={result.titles.meituan}
                  />
                  <CopyCard
                    badge="大众点评"
                    label="品质 · 口碑感"
                    content={result.titles.dianping}
                  />
                  <CopyCard
                    badge="小红书"
                    label="种草 · 情绪价值"
                    content={result.titles.xiaohongshu}
                  />
                </ResultSection>

                <ResultSection
                  title="卖点提炼"
                  description="5 条核心卖点，可用于详情页、海报、短视频脚本"
                >
                  {result.sellingPoints.map((point, i) => (
                    <CopyCard
                      key={i}
                      label={`卖点 ${i + 1}`}
                      content={point}
                    />
                  ))}
                </ResultSection>

                <ResultSection title="小红书种草文案">
                  <CopyCard
                    badge="小红书"
                    label="种草笔记正文"
                    content={result.xiaohongshuCopy}
                    variant="paragraph"
                  />
                </ResultSection>

                <ResultSection title="大众点评推广文案">
                  <CopyCard
                    badge="大众点评"
                    label="商家推广正文"
                    content={result.dianpingCopy}
                    variant="paragraph"
                  />
                </ResultSection>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="mt-12 border-t border-brand-100 py-6 text-center">
        <p className="text-xs text-brand-300">
          爆款文案 · 本地生活商家 AI 文案工具
        </p>
      </footer>
    </div>
  );
}
