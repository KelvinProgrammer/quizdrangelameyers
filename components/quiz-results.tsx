"use client"

import { useState } from "react"
import { getOrientation } from "@/lib/quiz-data"
import html2pdf from "html2pdf.js"
import type { KLOASubscaleResult } from "@/lib/quiz-data"
import ReportDisplay from "./report-display"

interface QuizResultsProps {
  scoreData: { totalScore: number; subscales: KLOASubscaleResult[] }
  onRetake: () => void
  assessmentType?: string
}

export default function QuizResults({
  scoreData,
  onRetake,
  assessmentType = "Assessment",
}: QuizResultsProps) {
  const result = getOrientation(scoreData.totalScore)
  const [emailSent, setEmailSent] = useState(false)
  const [userEmail, setUserEmail] = useState("")
  const [emailInput, setEmailInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)
  const [showEmailModal, setShowEmailModal] = useState(false)
  const [debriefEmailInput, setDebriefEmailInput] = useState("")
  const [debriefEmailLoading, setDebriefEmailLoading] = useState(false)
  const [isGeneratingText, setIsGeneratingText] = useState(false)
  const [isGeneratingWord, setIsGeneratingWord] = useState(false)

  const handleDownloadText = () => {
    try {
      setIsGeneratingText(true)
      const reportContent = `
================================================================================
                    KLOA ASSESSMENT REPORT
            Knower–Learner Orientation Assessment
================================================================================

YOUR ORIENTATION: ${result.orientation}
Total Score: ${scoreData.totalScore} / 130
Percentile: ${Math.round((scoreData.totalScore / 130) * 100)}%
Assessment Type: KLOA v1.0 (${assessmentType})

================================================================================
UNDERSTANDING YOUR RESULTS
================================================================================

${result.description}

================================================================================
SUBSCALE ANALYSIS
================================================================================

${scoreData.subscales
  .map((subscale) => `${subscale.name}: ${subscale.score}/${subscale.maxScore} (${subscale.percentage}% Learner-oriented)`)
  .join("\n")}

================================================================================
RECOMMENDATIONS FOR GROWTH
================================================================================

${result.recommendations.map((rec, idx) => `${idx + 1}. ${rec}`).join("\n")}

================================================================================
ORIENTATION SCALE REFERENCE
================================================================================

26–54: Knower
  Prioritizes established knowledge and deep expertise

55–69: Knower-leaning
  Expertise-focused with some openness to learning

70–86: Balanced / Bridge
  Integrates both expertise and learning

87–101: Learner-leaning
  Growth-focused with core competencies

102–130: Learner
  Driven by curiosity and continuous development

================================================================================
ASSESSMENT DETAILS
================================================================================

Assessment completed on: ${new Date().toLocaleDateString()}
Assessment version: KLOA v1.0
Assessor: Dr. Angela Meyers
Website: drangelameyers.com

================================================================================
`

      const element = document.createElement("a")
      const file = new Blob([reportContent], { type: "text/plain;charset=utf-8" })
      element.href = URL.createObjectURL(file)
      element.download = `kloa-assessment-${result.orientation.replace(/\s+/g, "-").toLowerCase()}.txt`
      
      setTimeout(() => {
        document.body.appendChild(element)
        element.click()
        document.body.removeChild(element)
        URL.revokeObjectURL(element.href)
        setIsGeneratingText(false)
      }, 100)
    } catch (error) {
      console.error("[v0] Error generating text file:", error)
      setIsGeneratingText(false)
      alert("Error downloading report. Please try again.")
    }
  }

  const handleDownloadReport = async () => {
    setIsGeneratingPDF(true)
    try {
      // Create a hidden div to hold the HTML content for PDF
      const element = document.createElement("div")
      element.style.display = "none"
      element.innerHTML = generateReportHTML()
      document.body.appendChild(element)

      // Load html2pdf library
      const opt = {
        margin: 10,
        filename: `kloa-assessment-${result.orientation.replace(/\s+/g, "-").toLowerCase()}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: "p", unit: "mm", format: "a4" },
      }

      html2pdf(element)
        .set(opt)
        .from(element)
        .save()
        .finally(() => {
          document.body.removeChild(element)
          setIsGeneratingPDF(false)
        })
    } catch (error) {
      console.error("Error generating PDF:", error)
      setIsGeneratingPDF(false)
      alert("Error generating PDF. Please try again.")
    }
  }

  const generateReportHTML = () => {
    return `
      <div style="font-family: Georgia, serif; color: #37322F; padding: 20px; max-width: 800px;">
        <h1 style="text-align: center; font-size: 28px; margin-bottom: 10px;">
          KLOA Assessment Report
        </h1>
        
        <h2 style="text-align: center; font-size: 20px; color: #666; margin-bottom: 30px;">
          Knower–Learner Orientation Assessment
        </h2>

        <div style="background: rgba(55,50,47,0.05); padding: 20px; border-radius: 8px; margin-bottom: 30px;">
          <h3 style="margin-top: 0; color: #37322F;">Your Orientation: <strong>${result.orientation}</strong></h3>
          <p><strong>Total Score:</strong> ${scoreData.totalScore} / 130</p>
          <p><strong>Percentile:</strong> ${Math.round((scoreData.totalScore / 130) * 100)}%</p>
          <p><strong>Assessment Type:</strong> KLOA v1.0 (${assessmentType})</p>
        </div>

        <h3 style="color: #37322F; border-bottom: 2px solid #37322F; padding-bottom: 10px;">
          Understanding Your Results
        </h3>
        <p>${result.description}</p>

        <h3 style="color: #37322F; border-bottom: 2px solid #37322F; padding-bottom: 10px; margin-top: 30px;">
          Subscale Analysis
        </h3>
        ${scoreData.subscales
          .map(
            (subscale) => `
          <div style="margin-bottom: 20px;">
            <p style="margin: 0 0 8px 0; font-weight: bold;">${subscale.name}</p>
            <div style="background: rgba(55,50,47,0.12); height: 20px; border-radius: 4px; overflow: hidden;">
              <div style="background: #37322F; height: 100%; width: ${subscale.percentage}%; border-radius: 4px;"></div>
            </div>
            <p style="margin: 8px 0 0 0; font-size: 12px; color: #666;">
              ${subscale.score} / ${subscale.maxScore} points (${subscale.percentage}% Learner-oriented)
            </p>
          </div>
        `,
          )
          .join("")}

        <h3 style="color: #37322F; border-bottom: 2px solid #37322F; padding-bottom: 10px; margin-top: 30px;">
          Recommendations for Growth
        </h3>
        <ol style="padding-left: 20px;">
          ${result.recommendations.map((rec) => `<li style="margin-bottom: 12px;">${rec}</li>`).join("")}
        </ol>

        <h3 style="color: #37322F; border-bottom: 2px solid #37322F; padding-bottom: 10px; margin-top: 30px;">
          Orientation Scale Reference
        </h3>
        <p>Your score places you in the <strong>${result.orientation}</strong> category:</p>
        <ul style="padding-left: 20px;">
          <li><strong>26–54: Knower</strong> - Prioritizes established knowledge and deep expertise</li>
          <li><strong>55–69: Knower-leaning</strong> - Expertise-focused with some openness to learning</li>
          <li><strong>70–86: Balanced / Bridge</strong> - Integrates both expertise and learning</li>
          <li><strong>87–101: Learner-leaning</strong> - Growth-focused with core competencies</li>
          <li><strong>102–130: Learner</strong> - Driven by curiosity and continuous development</li>
        </ul>

        <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid rgba(55,50,47,0.12); font-size: 12px; color: #666;">
          <p style="margin: 0 0 10px 0;">Assessment completed on ${new Date().toLocaleDateString()}</p>
          <p style="margin: 0;">KLOA v1.0 - Knower–Learner Orientation Assessment</p>
          <p style="margin: 10px 0 0 0;">Dr. Angela Meyers | drangelameyers.com</p>
        </div>
      </div>
    `
  }

  const handleSendEmail = async () => {
    if (!emailInput.trim()) {
      alert("Please enter your email address")
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch("/api/send-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: emailInput,
          orientation: result.orientation,
          score: scoreData.totalScore,
          subscales: scoreData.subscales,
        }),
      })

      if (response.ok) {
        setEmailSent(true)
        setUserEmail(emailInput)
        setEmailInput("")
      } else {
        alert("Failed to send email. Please try again.")
      }
    } catch (error) {
      console.error("Error sending email:", error)
      alert("Error sending email. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSendDebriefBookingLink = async () => {
    if (!debriefEmailInput.trim()) {
      alert("Please enter your email address")
      return
    }

    setDebriefEmailLoading(true)
    try {
      const response = await fetch("/api/send-debrief-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: debriefEmailInput,
        }),
      })

      if (response.ok) {
        alert("Booking link has been sent to your email!")
        setDebriefEmailInput("")
        setShowEmailModal(false)
      } else {
        alert("Failed to send booking link. Please try again.")
      }
    } catch (error) {
      console.error("Error:", error)
      alert("An error occurred. Please try again.")
    } finally {
      setDebriefEmailLoading(false)
    }
  }

  return (
    <div className="w-full min-h-screen bg-[#F7F5F3] flex flex-col">
      {/* Header */}
      <div className="border-b border-[rgba(55,50,47,0.12)] bg-white">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <h1 className="text-2xl md:text-3xl font-serif text-[#37322F]">Your Assessment Results</h1>
        </div>
      </div>

      {/* Score Display */}
      <div className="max-w-3xl mx-auto w-full px-4 py-12">
        <div className="bg-white rounded-lg border border-[rgba(55,50,47,0.12)] p-8 md:p-12 mb-8">
          <div className="flex items-center gap-6 mb-8">
            <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${result.color}`} />
            <div>
              <div className="text-5xl md:text-6xl font-serif text-[#37322F] mb-2">{result.orientation}</div>
              <div className="text-sm font-sans text-[rgba(55,50,47,0.60)]">Score: {scoreData.totalScore} / 130</div>
            </div>
          </div>
        </div>

        {/* Report Display */}
        <ReportDisplay result={result} scoreData={scoreData} />

        {/* Download & Email Actions */}
        <div className="bg-white rounded-lg border border-[rgba(55,50,47,0.12)] p-6 md:p-8 mb-8">
          <h3 className="text-lg font-serif text-[#37322F] mb-6">Get Your Full Report</h3>

          <div className="space-y-6">
            {/* Download Section */}
            <div>
              <p className="text-[rgba(55,50,47,0.80)] font-sans mb-4">
                Download your assessment report for your records.
              </p>
              <button
                onClick={handleDownloadText}
                disabled={isGeneratingText}
                className="w-full px-6 py-3 bg-[#37322F] text-white font-sans font-medium rounded-full hover:bg-[#2F3037] transition-colors disabled:opacity-50"
              >
                {isGeneratingText ? "Generating..." : "Download Report as Text File"}
              </button>
            </div>

            {/* Email Section */}
            <div className="border-t border-[rgba(55,50,47,0.12)] pt-6">
              <p className="text-[rgba(55,50,47,0.80)] font-sans mb-4">
                Receive your personalized assessment and recommendations via email.
              </p>
              {emailSent ? (
                <div className="bg-[rgba(34,197,94,0.1)] border border-[rgba(34,197,94,0.3)] rounded-lg p-4">
                  <p className="text-green-700 font-sans font-medium">
                    Report sent successfully to {userEmail}! Check your email for the full assessment.
                  </p>
                </div>
              ) : (
                <div className="flex gap-3 flex-col md:flex-row">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="flex-1 px-4 py-3 border border-[rgba(55,50,47,0.12)] rounded-full font-sans text-[#37322F] placeholder-[rgba(55,50,47,0.40)]"
                  />
                  <button
                    onClick={handleSendEmail}
                    disabled={isLoading}
                    className="px-6 py-3 bg-[#37322F] text-white font-sans font-medium rounded-full hover:bg-[#2F3037] transition-colors disabled:opacity-50"
                  >
                    {isLoading ? "Sending..." : "Send Email"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Debrief Booking Buttons - Only show for Debrief assessments */}
        {assessmentType === "Debrief" && (
          <div className="bg-white rounded-lg border border-[rgba(55,50,47,0.12)] p-6 md:p-8 mb-8">
            <h3 className="text-lg font-serif text-[#37322F] mb-6">Next Steps: Book Your Debrief Session</h3>
            <div className="space-y-3">
              <button
                onClick={() => setShowEmailModal(true)}
                className="block w-full px-6 py-3 bg-[#37322F] text-white font-sans font-medium rounded-full hover:bg-[#2F3037] transition-colors text-center"
              >
                Email Debrief Booking Link
              </button>
              <a
                href="https://calendar.google.com/calendar/u/0/r/appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-6 py-3 bg-[#37322F] text-white font-sans font-medium rounded-full hover:bg-[#2F3037] transition-colors text-center"
              >
                Book Google Appointment Now
              </a>
            </div>
          </div>
        )}

        {/* Return to Homepage Button */}
        <div className="text-center">
          <a
            href="https://www.drangelameyers.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 border border-[rgba(55,50,47,0.12)] text-[#37322F] font-sans font-medium rounded-full hover:bg-[rgba(55,50,47,0.05)] transition-colors"
          >
            Return to Homepage
          </a>
        </div>

        {/* Email Booking Modal */}
        {showEmailModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-lg p-8 max-w-md w-full">
              <h2 className="text-2xl font-serif text-[#37322F] mb-4">Send Booking Link</h2>
              <p className="text-[rgba(55,50,47,0.80)] font-sans mb-6">
                Enter your email address and we'll send you the debrief booking link.
              </p>
              <input
                type="email"
                placeholder="your.email@example.com"
                value={debriefEmailInput}
                onChange={(e) => setDebriefEmailInput(e.target.value)}
                className="w-full px-4 py-3 border border-[rgba(55,50,47,0.12)] rounded-lg font-sans text-[#37322F] placeholder-[rgba(55,50,47,0.40)] mb-4"
              />
              <div className="flex gap-3">
                <button
                  onClick={handleSendDebriefBookingLink}
                  disabled={debriefEmailLoading}
                  className="flex-1 px-4 py-3 bg-[#37322F] text-white font-sans font-medium rounded-lg hover:bg-[#2F3037] transition-colors disabled:opacity-50"
                >
                  {debriefEmailLoading ? "Sending..." : "Send Link"}
                </button>
                <button
                  onClick={() => {
                    setShowEmailModal(false)
                    setDebriefEmailInput("")
                  }}
                  className="flex-1 px-4 py-3 border border-[rgba(55,50,47,0.12)] text-[#37322F] font-sans font-medium rounded-lg hover:bg-[rgba(55,50,47,0.05)] transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
