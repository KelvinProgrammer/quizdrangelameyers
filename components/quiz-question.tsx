"use client"

import type { KLOAQuestion } from "@/lib/quiz-data"

interface KLOAQuestionProps {
  question: KLOAQuestion
  selectedAnswer: number
  onAnswerSelect: (answerIndex: number) => void
}

const LIKERT_SCALE = ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"]

export default function KLOAQuestionComponent({ question, selectedAnswer, onAnswerSelect }: KLOAQuestionProps) {
  return (
    <div className="space-y-8">
      {/* Question Section Label */}
      <div className="inline-block">
        <span className="text-xs font-sans font-medium text-[rgba(55,50,47,0.60)] uppercase tracking-wider bg-[rgba(55,50,47,0.05)] px-3 py-1 rounded-full">
          {question.section}
        </span>
      </div>

      {/* Question Text */}
      <div>
        <h2 className="text-2xl md:text-3xl font-serif text-[#37322F] leading-tight">{question.question}</h2>
      </div>

      <div className="space-y-3">
        {LIKERT_SCALE.map((label, index) => (
          <button
            key={index}
            onClick={() => onAnswerSelect(index)}
            className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
              selectedAnswer === index
                ? "border-[#37322F] bg-[rgba(55,50,47,0.05)]"
                : "border-[rgba(55,50,47,0.12)] bg-white hover:border-[rgba(55,50,47,0.20)]"
            }`}
          >
            <div className="flex items-center gap-4">
              {/* Radio Circle */}
              <div
                className={`w-5 h-5 rounded-full border-2 flex-shrink-0 transition-all ${
                  selectedAnswer === index ? "border-[#37322F] bg-[#37322F]" : "border-[rgba(55,50,47,0.30)]"
                }`}
              >
                {selectedAnswer === index && (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                )}
              </div>

              {/* Answer Text with Value */}
              <div className="flex-1">
                <span
                  className={`font-sans font-medium ${
                    selectedAnswer === index ? "text-[#37322F]" : "text-[rgba(55,50,47,0.80)]"
                  }`}
                >
                  {label}
                </span>
              </div>

              {/* Scale Value Badge */}
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-sans font-bold ${
                  selectedAnswer === index
                    ? "bg-[#37322F] text-white"
                    : "bg-[rgba(55,50,47,0.10)] text-[rgba(55,50,47,0.60)]"
                }`}
              >
                {index + 1}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
