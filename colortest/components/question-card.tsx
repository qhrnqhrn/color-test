"use client"

import type { Question } from "@/lib/color-quiz-data"
import { cn } from "@/lib/utils"

interface QuestionCardProps {
  question: Question
  selectedValue: string | undefined
  onSelect: (questionId: number, value: string) => void
  index: number
}

export function QuestionCard({
  question,
  selectedValue,
  onSelect,
  index,
}: QuestionCardProps) {
  return (
    <div
      className="animate-fade-in-up rounded-2xl border border-border bg-card p-5 md:p-6"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="mb-5 flex items-start gap-3">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/40 text-[11px] font-light text-primary">
          {question.id}
        </span>
        <div>
          <span className="mb-1.5 inline-block text-[10px] tracking-[0.15em] text-muted-foreground uppercase">
            {question.category}
          </span>
          <h3 className="text-[15px] font-light leading-relaxed text-foreground">
            {question.question}
          </h3>
        </div>
      </div>

      <div className="flex flex-col gap-2 pl-0 md:pl-9">
        {question.options.map((option) => {
          const isSelected = selectedValue === option.value
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onSelect(question.id, option.value)}
              className={cn(
                "group flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-[13px] leading-relaxed transition-all duration-300",
                isSelected
                  ? "border-primary/60 bg-primary/5 text-foreground"
                  : "border-transparent bg-secondary/60 text-foreground/80 hover:border-border hover:bg-secondary"
              )}
            >
              <span
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                  isSelected
                    ? "border-primary bg-primary"
                    : "border-muted-foreground/25 group-hover:border-primary/40"
                )}
              >
                {isSelected && (
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
                )}
              </span>
              <span className="font-light">{option.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
