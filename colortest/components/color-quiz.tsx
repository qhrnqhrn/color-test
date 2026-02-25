"use client"

import { useState, useCallback, useRef } from "react"
import {
  questions,
  calculateResult,
  type Gender,
} from "@/lib/color-quiz-data"
import { QuizProgress } from "@/components/quiz-progress"
import { QuestionCard } from "@/components/question-card"
import { QuizResultView } from "@/components/quiz-result"
import {
  FloatingParticles,
  BalletRibbon,
  BalletSlipperIcon,
  OrnamentDivider,
  TutuLines,
} from "@/components/ballet-elements"
import { cn } from "@/lib/utils"

function SwanIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className}>
      <path
        d="M20 4c-2 0-4 1.5-5 4-1.5 3.5-1 7 0 10 .8 2.5 1.5 5 1 7.5-.5 2-2 3.5-4 4.5-2.5 1.2-5 1.5-7 1h-1c0 1 .5 2 1.5 2.5 1.5.8 3.5 1 5.5.8 2.5-.3 5-1 7-2.5 2-1.5 3.5-3.5 4.5-6 1-2.8 1-5.8 0-8.5C21 13.5 20 10 20 7c0-1 0-2 .5-2.5.3-.3.5-.5.5-.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="17" cy="8" r="0.8" fill="currentColor" />
    </svg>
  )
}

export function ColorQuiz() {
  const [gender, setGender] = useState<Gender | null>(null)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [showMissing, setShowMissing] = useState(false)
  const questionsRef = useRef<HTMLDivElement>(null)

  const answeredCount = Object.keys(answers).length
  const allAnswered = answeredCount === questions.length

  const handleSelect = useCallback((questionId: number, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
    setShowMissing(false)
  }, [])

  const handleSubmit = () => {
    if (!allAnswered) {
      setShowMissing(true)
      const firstUnanswered = questions.find((q) => !answers[q.id])
      if (firstUnanswered) {
        const el = document.getElementById(`question-${firstUnanswered.id}`)
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" })
      }
      return
    }
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleRestart = () => {
    setGender(null)
    setAnswers({})
    setSubmitted(false)
    setShowMissing(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  if (submitted && gender) {
    const resultData = calculateResult(answers)
    return <QuizResultView result={resultData} gender={gender} onRestart={handleRestart} />
  }

  /* ---- Gender Selection Screen ---- */
  if (!gender) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-12">
        <FloatingParticles count={15} />

        {/* Background decorative elements */}
        <div className="pointer-events-none absolute top-8 left-1/2 -translate-x-1/2" aria-hidden="true">
          <TutuLines className="w-80 opacity-40 md:w-[500px]" />
        </div>

        <div className="relative z-10 w-full max-w-sm text-center">
          {/* Swan + ribbon header */}
          <div className="mb-8">
            <div className="relative mx-auto mb-4 h-20 w-20">
              <div className="absolute inset-0 animate-glow-pulse rounded-full bg-primary/10 blur-xl" />
              <SwanIcon className="relative mx-auto h-16 w-16 animate-sway text-primary/60" />
            </div>
            <BalletRibbon className="mx-auto mb-4 w-48 opacity-60" />
            <div className="mb-2 flex items-center justify-center gap-2">
              <div className="h-px w-10 animate-line-expand bg-border" />
              <span className="animate-breathe text-[10px] tracking-[0.35em] text-muted-foreground">
                {'COLOR SEASON'}
              </span>
              <div className="h-px w-10 animate-line-expand bg-border" />
            </div>
          </div>

          <h1 className="animate-fade-in-up mb-2 text-balance text-xl font-light tracking-wider text-foreground md:text-2xl">
            {'专业12季色彩季节型人测试'}
          </h1>
          <p className="animate-fade-in-up mb-10 text-pretty text-[13px] font-light leading-relaxed text-muted-foreground" style={{ animationDelay: "150ms" }}>
            {'发现你的专属色彩季节型'}
            <br />
            {'找到最适合你的搭配方案'}
          </p>

          <p className="animate-fade-in-up mb-5 text-[12px] tracking-wider text-muted-foreground" style={{ animationDelay: "250ms" }}>
            {'请先选择你的性别'}
          </p>

          <div className="animate-fade-in-up flex flex-col gap-3" style={{ animationDelay: "350ms" }}>
            <button
              onClick={() => setGender("female")}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card px-6 py-6 text-center transition-all duration-500 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(201,168,160,0.12)] active:scale-[0.98]"
            >
              <div className="pointer-events-none absolute top-2 right-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <BalletSlipperIcon className="h-6 w-6" />
              </div>
              <span className="mb-1 block text-lg font-light text-foreground transition-colors duration-300 group-hover:text-primary">
                {'女生'}
              </span>
              <span className="text-[11px] text-muted-foreground">{'Female'}</span>
            </button>
            <button
              onClick={() => setGender("male")}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card px-6 py-6 text-center transition-all duration-500 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(201,168,160,0.12)] active:scale-[0.98]"
            >
              <div className="pointer-events-none absolute top-2 right-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-primary/40">
                  <path d="M12 2L15 8L12 14L9 8Z" stroke="currentColor" strokeWidth="1" />
                  <path d="M8 13L12 14L16 13L17 20H7Z" stroke="currentColor" strokeWidth="1" />
                </svg>
              </div>
              <span className="mb-1 block text-lg font-light text-foreground transition-colors duration-300 group-hover:text-primary">
                {'男生'}
              </span>
              <span className="text-[11px] text-muted-foreground">{'Male'}</span>
            </button>
          </div>

          <div className="animate-fade-in-up mt-10" style={{ animationDelay: "450ms" }}>
            <OrnamentDivider className="mb-4" />
            <p className="text-[10px] tracking-wide text-muted-foreground/50">
              {'15 questions / 3 min'}
            </p>
          </div>
        </div>

        {/* Bottom decorative ribbon */}
        <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 opacity-30" aria-hidden="true">
          <BalletRibbon className="w-64" />
        </div>
      </div>
    )
  }

  /* ---- Quiz Screen ---- */
  return (
    <div className="relative mx-auto max-w-lg px-4 py-6 md:py-10">
      <FloatingParticles count={8} />

      {/* Header */}
      <header className="relative z-10 mb-8 text-center">
        <div className="mb-3 flex items-center justify-center gap-2">
          <div className="h-px w-8 animate-line-expand bg-border" />
          <SwanIcon className="h-6 w-6 animate-sway text-primary/50" />
          <div className="h-px w-8 animate-line-expand bg-border" />
        </div>
        <h1 className="mb-1.5 text-balance text-lg font-light tracking-wider text-foreground md:text-xl">
          {'专业12季色彩季节型人测试'}
        </h1>
        <p className="text-[12px] font-light tracking-wide text-muted-foreground">
          {gender === "female" ? "女生" : "男生"}{" / "}{"15道题 / 约3分钟"}
        </p>
      </header>

      {/* Progress */}
      <div className="sticky top-0 z-20 mb-6 rounded-xl bg-background/90 px-1 py-3 backdrop-blur-md">
        <QuizProgress current={answeredCount} total={questions.length} />
      </div>

      {/* Questions */}
      <div ref={questionsRef} className="relative z-10 flex flex-col gap-4">
        {questions.map((question, index) => {
          const isMissing = showMissing && !answers[question.id]
          return (
            <div
              key={question.id}
              id={`question-${question.id}`}
              className={cn(
                "transition-all duration-300",
                isMissing && "rounded-2xl ring-1 ring-destructive/40"
              )}
            >
              <QuestionCard
                question={question}
                selectedValue={answers[question.id]}
                onSelect={handleSelect}
                index={index}
              />
              {isMissing && (
                <p className="mt-1 px-2 text-[11px] text-destructive">
                  {"请回答此题"}
                </p>
              )}
            </div>
          )
        })}
      </div>

      {/* Decorative divider before submit */}
      <div className="relative z-10 mt-8">
        <OrnamentDivider className="mb-6" />
      </div>

      {/* Submit */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        {showMissing && !allAnswered && (
          <p className="text-[12px] text-destructive">
            {"还有 "}
            {questions.length - answeredCount}
            {" 题未作答"}
          </p>
        )}
        <button
          onClick={handleSubmit}
          className={cn(
            "relative overflow-hidden rounded-full px-10 py-3.5 text-[13px] font-light tracking-wider transition-all duration-500 active:scale-[0.97]",
            allAnswered
              ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(201,168,160,0.25)] hover:shadow-[0_0_30px_rgba(201,168,160,0.4)]"
              : "border border-border bg-card text-muted-foreground hover:bg-secondary"
          )}
        >
          {allAnswered && (
            <span className="pointer-events-none absolute inset-0 animate-glow-pulse bg-primary-foreground/10" />
          )}
          <span className="relative">{"提交并查看结果"}</span>
        </button>
        <p className="text-[11px] text-muted-foreground">
          {answeredCount} / {questions.length}
        </p>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-12 text-center">
        <TutuLines className="mx-auto mb-4 w-48 opacity-30" />
        <p className="text-[10px] text-muted-foreground">
          {"本测试仅供参考，建议结合专业色彩顾问意见"}
        </p>
      </footer>
    </div>
  )
}
