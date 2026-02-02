"use client"

import { useState } from "react"
import QuizContainer from "@/components/quiz-container"
import QuizStart from "@/components/quiz-start"

export default function QuizPage() {
  const [hasStarted, setHasStarted] = useState(false)

  if (!hasStarted) {
    return <QuizStart onStart={() => setHasStarted(true)} price={99} />
  }

  return <QuizContainer assessmentType="Quiz" />
}
