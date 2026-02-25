"use client"

import { useState } from "react"
import type { Gender, SeasonResult, QuizResult as QuizResultType } from "@/lib/color-quiz-data"
import { seasonResults } from "@/lib/color-quiz-data"
import { cn } from "@/lib/utils"
import {
  Lock, Unlock, Sparkles, ArrowLeft, Eye,
  Palette, ShirtIcon, Gem, Scissors, Droplets,
  Heart, CircleDot, Glasses, Star, Users,
} from "lucide-react"
import {
  FloatingParticles,
  BalletRibbon,
  OrnamentDivider,
  RevealOnScroll,
  GlowRing,
  TutuLines,
} from "@/components/ballet-elements"

interface QuizResultProps {
  result: QuizResultType
  gender: Gender
  onRestart: () => void
}

function ColorSwatchGrid({ colors }: { colors: { name: string; hex: string }[] }) {
  return (
    <div className="grid grid-cols-4 gap-2.5 md:grid-cols-6">
      {colors.map((c, i) => (
        <div key={i} className="group flex flex-col items-center gap-1.5">
          <div
            className="h-11 w-11 rounded-xl border border-border/40 shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:shadow-md md:h-12 md:w-12"
            style={{ backgroundColor: c.hex }}
          />
          <span className="text-center text-[10px] leading-tight text-muted-foreground">
            {c.name}
          </span>
        </div>
      ))}
    </div>
  )
}

function Section({
  icon: Icon,
  title,
  children,
  delay = 0,
}: {
  icon: React.ElementType
  title: string
  children: React.ReactNode
  delay?: number
}) {
  return (
    <RevealOnScroll delay={delay}>
      <div className="rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:shadow-[0_4px_20px_rgba(201,168,160,0.08)] md:p-6">
        <div className="mb-4 flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
            <Icon className="h-3.5 w-3.5 text-primary" />
          </div>
          <h3 className="text-sm font-medium tracking-wide text-foreground">{title}</h3>
        </div>
        {children}
      </div>
    </RevealOnScroll>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5 text-[13px] font-light leading-relaxed text-foreground/80">
          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/50" />
          {item}
        </li>
      ))}
    </ul>
  )
}

function TagList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <span
          key={i}
          className="rounded-xl border border-border bg-secondary/60 px-3 py-1.5 text-[12px] font-light text-foreground/80 transition-colors hover:bg-primary/5"
        >
          {item}
        </span>
      ))}
    </div>
  )
}

export function QuizResultView({ result, gender, onRestart }: QuizResultProps) {
  const [password, setPassword] = useState("")
  const [unlocked, setUnlocked] = useState(false)
  const [error, setError] = useState(false)
  const [shake, setShake] = useState(false)

  const primary = seasonResults[result.primary]
  const secondary = result.secondary ? seasonResults[result.secondary] : null

  const handleUnlock = () => {
    if (password === "color123") {
      setUnlocked(true)
      setError(false)
    } else {
      setError(true)
      setShake(true)
      setTimeout(() => setShake(false), 500)
    }
  }

  const isFemale = gender === "female"

  return (
    <div className="relative mx-auto max-w-lg px-4 py-8 md:py-12">
      <FloatingParticles count={10} />

      {/* ---- Header Result Card ---- */}
      <div className="animate-scale-in relative mb-6 overflow-hidden rounded-2xl border border-border bg-card p-6 text-center md:p-8">
        {/* Background glow */}
        <GlowRing className="absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2" />

        {/* Top ribbon decoration */}
        <BalletRibbon className="mx-auto mb-4 w-36 opacity-40" />

        <div className="relative z-10">
          <div className="mb-5 inline-flex animate-breathe items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-[11px] tracking-[0.2em] text-primary">
            <Sparkles className="h-3 w-3" />
            <span>{"YOUR COLOR SEASON"}</span>
          </div>

          <h2 className="animate-text-reveal mb-1.5 text-2xl font-light tracking-wide text-foreground md:text-3xl">
            {primary.label}
          </h2>
          <p className="mb-1 text-xs tracking-[0.25em] text-muted-foreground">
            {primary.seasonEn}
          </p>
          <p className="mb-6 text-[13px] font-light text-muted-foreground">
            {primary.subtitle}
          </p>

          {/* Mixed type badge */}
          {result.isMixed && secondary && (
            <div className="mx-auto mb-6 max-w-xs rounded-xl border border-accent bg-accent/8 px-4 py-3.5">
              <p className="text-[12px] font-light leading-relaxed text-foreground/80">
                {"你的色彩类型介于两者之间"}
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">
                {result.mixLabel}
              </p>
              <div className="mx-auto mt-2 flex items-center justify-center gap-3 text-[11px] text-muted-foreground">
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5">
                  {primary.label} {result.primaryScore}{"分"}
                </span>
                <span className="text-border">{"|"}</span>
                <span className="rounded-full bg-accent/20 px-2.5 py-0.5">
                  {secondary.label} {result.secondaryScore}{"分"}
                </span>
              </div>
            </div>
          )}

          {/* Keywords */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
            {primary.keywords.map((kw, i) => (
              <span
                key={i}
                className="rounded-full border border-border px-3 py-0.5 text-[11px] font-light tracking-wide text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
              >
                {kw}
              </span>
            ))}
          </div>

          {/* Color preview circles */}
          <div className="flex items-center justify-center gap-2">
            {primary.bestColors.slice(0, 6).map((c, i) => (
              <div
                key={i}
                className="h-9 w-9 rounded-full border-2 border-card shadow-sm transition-transform duration-300 hover:scale-110 md:h-10 md:w-10"
                style={{
                  backgroundColor: c.hex,
                  animationDelay: `${i * 100}ms`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Bottom decorative lines */}
        <TutuLines className="mx-auto mt-5 w-48 opacity-30" />
      </div>

      {/* ---- Description ---- */}
      <RevealOnScroll delay={100}>
        <div className="mb-6 rounded-2xl border border-border bg-card p-5 md:p-6">
          <p className="text-[13px] font-light leading-[1.9] text-foreground/80">
            {primary.description}
          </p>
          {result.isMixed && secondary && (
            <p className="mt-3 text-[13px] font-light leading-[1.9] text-foreground/80">
              {"同时你也带有"}
              <span className="font-medium text-foreground">{secondary.label}</span>
              {"的特质：你可以参考次要类型的色彩建议作为补充，在两个色板之间灵活选择。"}
            </p>
          )}
        </div>
      </RevealOnScroll>

      {/* ---- Password Gate ---- */}
      {!unlocked ? (
        <RevealOnScroll delay={200}>
          <div className="rounded-2xl border border-border bg-card p-5 md:p-6">
            <div className="mb-3 flex items-center gap-2.5 text-foreground">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
                <Lock className="h-3.5 w-3.5 text-primary" />
              </div>
              <h3 className="text-sm font-medium tracking-wide">
                {"查看完整分析报告"}
              </h3>
            </div>
            <p className="mb-5 text-[13px] font-light leading-relaxed text-muted-foreground">
              {"完整报告包含适合/避免色板、穿搭建议、饰品发型、粉底腮红口红眼影美瞳推荐、同类型明星参考等专业内容。"}
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <input
                type="password"
                placeholder="请输入密码"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError(false)
                }}
                onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                className={cn(
                  "flex-1 rounded-xl border bg-secondary/50 px-4 py-2.5 text-[13px] font-light text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all",
                  error && "border-destructive",
                  shake && "animate-shake"
                )}
              />
              <button
                onClick={handleUnlock}
                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-[13px] font-light tracking-wide text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_15px_rgba(201,168,160,0.3)] active:scale-[0.98]"
              >
                <Unlock className="h-3.5 w-3.5" />
                <span>{"解锁"}</span>
              </button>
            </div>
            {error && (
              <p className="mt-2 text-[11px] text-destructive">
                {"密码错误，请重新输入"}
              </p>
            )}
          </div>
        </RevealOnScroll>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Unlocked badge */}
          <RevealOnScroll>
            <div className="flex items-center justify-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2.5 text-[12px] tracking-wide text-primary">
              <Eye className="h-3.5 w-3.5" />
              <span>{"完整分析报告已解锁"}</span>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={50}>
            <OrnamentDivider />
          </RevealOnScroll>

          {/* Best Colors */}
          <Section icon={Palette} title="最适合的颜色" delay={100}>
            <ColorSwatchGrid colors={primary.bestColors} />
            {result.isMixed && secondary && (
              <>
                <OrnamentDivider className="my-4" />
                <p className="mb-3 text-[11px] tracking-wider text-muted-foreground">
                  {"次要类型色板（"}{secondary.label}{"）"}
                </p>
                <ColorSwatchGrid colors={secondary.bestColors.slice(0, 6)} />
              </>
            )}
          </Section>

          {/* Avoid Colors */}
          <Section icon={CircleDot} title="建议避免的颜色" delay={150}>
            <ColorSwatchGrid colors={primary.avoidColors} />
          </Section>

          {/* Neutral Colors */}
          <Section
            icon={Palette}
            title={"百搭中性色 / 金属色：" + primary.metalColor}
            delay={200}
          >
            <ColorSwatchGrid colors={primary.neutralColors} />
          </Section>

          <RevealOnScroll delay={220}>
            <OrnamentDivider />
          </RevealOnScroll>

          {/* Outfit Tips */}
          <Section
            icon={ShirtIcon}
            title={isFemale ? "穿搭建议（女生）" : "穿搭建议（男生）"}
            delay={250}
          >
            <BulletList
              items={isFemale ? primary.outfitTipsFemale : primary.outfitTipsMale}
            />
          </Section>

          {/* Accessories */}
          <Section
            icon={Gem}
            title={isFemale ? "饰品建议（女生）" : "饰品建议（男生）"}
            delay={300}
          >
            <TagList
              items={isFemale ? primary.accessoryFemale : primary.accessoryMale}
            />
          </Section>

          {/* Hairstyle */}
          <Section
            icon={Scissors}
            title={
              isFemale ? "发型与发色建议（女生）" : "发型与发色建议（男生）"
            }
            delay={350}
          >
            <BulletList
              items={isFemale ? primary.hairstyleFemale : primary.hairstyleMale}
            />
          </Section>

          <RevealOnScroll delay={370}>
            <OrnamentDivider />
          </RevealOnScroll>

          {/* Foundation */}
          <Section icon={Droplets} title="粉底色号推荐" delay={400}>
            <BulletList items={primary.foundationShades} />
          </Section>

          {/* Blush */}
          <Section icon={Heart} title="腮红色系推荐" delay={450}>
            <TagList items={primary.blushColors} />
          </Section>

          {/* Lip */}
          <Section icon={Heart} title="口红色系推荐" delay={500}>
            <TagList items={primary.lipColors} />
          </Section>

          {/* Contact Lens */}
          <Section icon={Glasses} title="美瞳款式推荐" delay={550}>
            <BulletList items={primary.contactLens} />
          </Section>

          {/* Eyeshadow */}
          <Section icon={Star} title="眼影推荐" delay={600}>
            <TagList items={primary.eyeshadow} />
          </Section>

          <RevealOnScroll delay={620}>
            <OrnamentDivider />
          </RevealOnScroll>

          {/* Celebrities */}
          <Section icon={Users} title="同类型明星参考" delay={650}>
            <div className="flex flex-col gap-4">
              <div>
                <p className="mb-2.5 text-[11px] tracking-wider text-muted-foreground">
                  {"女性明星"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {primary.celebsFemale.map((c, i) => (
                    <span
                      key={i}
                      className="rounded-xl border border-border bg-secondary/60 px-3 py-1.5 text-[12px] font-light text-foreground/80 transition-colors hover:bg-primary/5"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2.5 text-[11px] tracking-wider text-muted-foreground">
                  {"男性明星"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {primary.celebsMale.map((c, i) => (
                    <span
                      key={i}
                      className="rounded-xl border border-border bg-secondary/60 px-3 py-1.5 text-[12px] font-light text-foreground/80 transition-colors hover:bg-primary/5"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Section>

          {/* If mixed, show secondary type celebrities too */}
          {result.isMixed && secondary && (
            <Section
              icon={Users}
              title={`次要类型明星参考（${secondary.label}）`}
              delay={700}
            >
              <div className="flex flex-col gap-4">
                <div>
                  <p className="mb-2.5 text-[11px] tracking-wider text-muted-foreground">
                    {"女性明星"}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {secondary.celebsFemale.map((c, i) => (
                      <span
                        key={i}
                        className="rounded-xl border border-border bg-secondary/60 px-3 py-1.5 text-[12px] font-light text-foreground/80 transition-colors hover:bg-primary/5"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2.5 text-[11px] tracking-wider text-muted-foreground">
                    {"男性明星"}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {secondary.celebsMale.map((c, i) => (
                      <span
                        key={i}
                        className="rounded-xl border border-border bg-secondary/60 px-3 py-1.5 text-[12px] font-light text-foreground/80 transition-colors hover:bg-primary/5"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Section>
          )}
        </div>
      )}

      {/* ---- Restart ---- */}
      <RevealOnScroll delay={100}>
        <div className="mt-8 flex justify-center">
          <button
            onClick={onRestart}
            className="flex items-center gap-2 rounded-full border border-border bg-card px-6 py-2.5 text-[13px] font-light tracking-wide text-foreground transition-all hover:bg-secondary hover:shadow-sm active:scale-[0.98]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{"重新测试"}</span>
          </button>
        </div>
      </RevealOnScroll>

      {/* Footer */}
      <footer className="mt-8 text-center">
        <TutuLines className="mx-auto mb-3 w-32 opacity-25" />
        <p className="text-[11px] text-muted-foreground">
          {"本测试仅供参考，建议结合专业色彩顾问意见"}
        </p>
      </footer>
    </div>
  )
}
