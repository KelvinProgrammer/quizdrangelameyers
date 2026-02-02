import type { KLOASubscaleResult } from "@/lib/quiz-data"

interface GeneratePDFOptions {
  orientation: string
  totalScore: number
  subscales: KLOASubscaleResult[]
  description: string
  recommendations: string[]
  assessmentType: string
}

export async function generatePDF(options: GeneratePDFOptions): Promise<void> {
  try {
    // Dynamically load html2pdf from CDN
    const script = document.createElement("script")
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"

    script.onload = () => {
      const element = document.createElement("div")
      element.innerHTML = generateHTMLContent(options)

      const opt = {
        margin: 10,
        filename: `kloa-assessment-${options.orientation.replace(/\s+/g, "-").toLowerCase()}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: "p", unit: "mm", format: "a4" },
      }

      // Access html2pdf from window
      const html2pdf = (window as any).html2pdf
      if (html2pdf && html2pdf.default) {
        html2pdf.default().set(opt).from(element).save()
      }
    }

    document.head.appendChild(script)
  } catch (error) {
    console.error("Error generating PDF:", error)
    throw error
  }
}

function generateHTMLContent(options: GeneratePDFOptions): string {
  return `
    <div style="font-family: Georgia, serif; color: #37322F; padding: 20px; max-width: 800px;">
      <h1 style="text-align: center; font-size: 28px; margin-bottom: 10px;">
        KLOA Assessment Report
      </h1>
      
      <h2 style="text-align: center; font-size: 20px; color: #666; margin-bottom: 30px;">
        Knower–Learner Orientation Assessment
      </h2>

      <div style="background: rgba(55,50,47,0.05); padding: 20px; border-radius: 8px; margin-bottom: 30px;">
        <h3 style="margin-top: 0; color: #37322F;">Your Orientation: <strong>${options.orientation}</strong></h3>
        <p><strong>Total Score:</strong> ${options.totalScore} / 130</p>
        <p><strong>Percentile:</strong> ${Math.round((options.totalScore / 130) * 100)}%</p>
        <p><strong>Assessment Type:</strong> ${options.assessmentType}</p>
      </div>

      <h3 style="color: #37322F; border-bottom: 2px solid #37322F; padding-bottom: 10px;">
        Understanding Your Results
      </h3>
      <p>${options.description}</p>

      <h3 style="color: #37322F; border-bottom: 2px solid #37322F; padding-bottom: 10px; margin-top: 30px;">
        Subscale Analysis
      </h3>
      ${options.subscales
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
        ${options.recommendations.map((rec) => `<li style="margin-bottom: 12px;">${rec}</li>`).join("")}
      </ol>

      <h3 style="color: #37322F; border-bottom: 2px solid #37322F; padding-bottom: 10px; margin-top: 30px;">
        Orientation Scale Reference
      </h3>
      <p>Your score places you in the <strong>${options.orientation}</strong> category:</p>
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
