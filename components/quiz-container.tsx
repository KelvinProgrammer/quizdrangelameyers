"use client"

import { useState } from "react"
import { KLOA_QUESTIONS, calculateScore } from "@/lib/quiz-data"
import KLOAQuestionComponent from "./quiz-question"
import QuizResults from "./quiz-results"

interface QuizContainerProps {
  assessmentType?: string
}

export default function QuizContainer({ assessmentType = "Assessment" }: QuizContainerProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>(Array(KLOA_QUESTIONS.length).fill(-1))
  const [quizComplete, setQuizComplete] = useState(false)
  const [scoreData, setScoreData] = useState<{ totalScore: number; subscales: any[] } | null>(null)

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = answerIndex
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < KLOA_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      completeQuiz()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const completeQuiz = () => {
    const result = calculateScore(answers)
    setScoreData(result)
    setQuizComplete(true)
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers(Array(KLOA_QUESTIONS.length).fill(-1))
    setQuizComplete(false)
    setScoreData(null)
  }

  if (quizComplete && scoreData) {
    return <QuizResults scoreData={scoreData} onRetake={resetQuiz} assessmentType={assessmentType} />
  }

  return (
    <div className="w-full min-h-screen bg-[#F7F5F3] flex flex-col">
      {/* Header */}
      <div className="border-b border-[rgba(55,50,47,0.12)] bg-white">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <h1 className="text-2xl md:text-3xl font-serif text-[#37322F]">Knower–Learner Orientation Assessment</h1>
          <p className="text-[rgba(55,50,47,0.80)] mt-2 font-sans">
            Discover your orientation toward knowledge and learning
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b border-[rgba(55,50,47,0.12)]">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-sans text-[#37322F]">
              Question {currentQuestion + 1} of {KLOA_QUESTIONS.length}
            </span>
            <span className="text-sm font-sans text-[rgba(55,50,47,0.60)]">
              {Math.round(((currentQuestion + 1) / KLOA_QUESTIONS.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-[rgba(55,50,47,0.12)] rounded-full h-2">
            <div
              className="bg-[#37322F] h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((currentQuestion + 1) / KLOA_QUESTIONS.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Question Content */}
      <div className="flex-1 flex flex-col">
        <div className="max-w-3xl mx-auto w-full px-4 py-8 md:py-12">
          <KLOAQuestionComponent
            question={KLOA_QUESTIONS[currentQuestion]}
            selectedAnswer={answers[currentQuestion]}
            onAnswerSelect={handleAnswer}
          />
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="border-t border-[rgba(55,50,47,0.12)] bg-white">
        <div className="max-w-3xl mx-auto px-4 py-6 flex justify-between gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-6 py-2 rounded-full border border-[rgba(55,50,47,0.12)] text-[#37322F] font-sans font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[rgba(55,50,47,0.05)] transition-colors"
          >
            Previous
          </button>

          <button
            onClick={handleNext}
            disabled={answers[currentQuestion] === -1}
            className="px-6 py-2 rounded-full bg-[#37322F] text-white font-sans font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#2F3037] transition-colors"
          >
            {currentQuestion === KLOA_QUESTIONS.length - 1 ? "Complete Assessment" : "Next"}
          </button>
        </div>
      </div>
    </div>
  )
}
