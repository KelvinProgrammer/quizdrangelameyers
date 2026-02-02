"use client"

import { useState } from "react"
import QuizContainer from "@/components/quiz-container"
import DebriefStart from "@/components/debrief-start"

export default function DebriefPage() {
  const [hasStarted, setHasStarted] = useState(false)

  if (!hasStarted) {
    return <DebriefStart onStart={() => setHasStarted(true)} />
  }

  return <QuizContainer assessmentType="Debrief" />
}
