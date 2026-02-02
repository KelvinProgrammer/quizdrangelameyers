import nodemailer from "nodemailer"
import { getOrientation } from "@/lib/quiz-data"
import type { KLOASubscaleResult } from "@/lib/quiz-data"

export async function POST(request: Request) {
  try {
    const { email, orientation, score, subscales } = await request.json()

    if (!email || score === undefined) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.GMAIL_USER || "info@drangelameyers.com",
        pass: process.env.GMAIL_PASS || "fbofxnbcpmhhqrbu",
      },
    })

    const result = getOrientation(score)

    const emailContent = `
      <html>
        <head>
          <style>
            body { font-family: 'Georgia', serif; color: #37322F; line-height: 1.6; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; }
            .content { background: white; padding: 30px; }
            .section { margin: 20px 0; padding-bottom: 20px; border-bottom: 1px solid rgba(55,50,47,0.12); }
            .section:last-child { border-bottom: none; }
            h2 { color: #37322F; margin: 0 0 15px 0; font-size: 20px; }
            h3 { color: #37322F; margin: 15px 0 10px 0; font-size: 16px; }
            p { margin: 10px 0; }
            .score-box { background: rgba(55,50,47,0.05); padding: 15px; border-radius: 8px; margin: 15px 0; }
            .next-steps { background: rgba(55,50,47,0.05); padding: 15px; border-radius: 8px; margin: 15px 0; }
            .next-steps ol { padding-left: 20px; margin: 10px 0; }
            .next-steps li { margin: 8px 0; }
            .footer { text-align: left; padding-top: 20px; margin-top: 30px; border-top: 1px solid rgba(55,50,47,0.12); font-size: 13px; color: #666; }
            .signature { font-style: italic; margin: 20px 0 0 0; }
            .tagline { font-size: 12px; color: #999; margin: 5px 0; }
            .website { color: #37322F; text-decoration: none; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="content">
              <div class="section">
                <p>Greetings,</p>
                <p>Thank you for completing the Knower–Learner Assessment.</p>
                <p>Your results are ready, and your personalized report is included below.</p>
              </div>

              <div class="section">
                <h2>Your Report</h2>
                <div class="score-box">
                  <h3 style="margin-top: 0;">Your Orientation: <strong>${result.orientation}</strong></h3>
                  <p style="margin: 10px 0 0 0;"><strong>Total Score:</strong> ${score} / 130</p>
                  <p><strong>Percentile:</strong> ${Math.round((score / 130) * 100)}%</p>
                </div>
                
                <h3>Understanding Your Results</h3>
                <p>${result.description}</p>

                <h3>Subscale Analysis</h3>
                ${subscales
                  .map(
                    (subscale: KLOASubscaleResult) => `
                  <div style="margin: 12px 0;">
                    <p style="margin: 0 0 6px 0; font-weight: bold;">${subscale.name}</p>
                    <div style="background: rgba(55,50,47,0.12); height: 8px; border-radius: 4px; overflow: hidden;">
                      <div style="background: #37322F; height: 100%; width: ${subscale.percentage}%;"></div>
                    </div>
                    <p style="margin: 6px 0 0 0; font-size: 12px; color: #666;">
                      ${subscale.score} / ${subscale.maxScore} points
                    </p>
                  </div>
                `,
                  )
                  .join("")}
              </div>

              <div class="section">
                <h2>What's Next</h2>
                <div class="next-steps">
                  <ol>
                    <li>Skim the summary first to get the big picture.</li>
                    <li>Review your strengths + growth edges to spot the patterns that show up most often.</li>
                    <li>Try one recommendation this week and notice what changes.</li>
                  </ol>
                </div>
              </div>

              <div class="section">
                <h3>Recommendations for Growth</h3>
                <ol style="padding-left: 20px; margin: 10px 0;">
                  ${result.recommendations.map((rec) => `<li style="margin-bottom: 8px;">${rec}</li>`).join("")}
                </ol>
              </div>

              <div class="section">
                <p>If you have any questions, reply to this email and we'll help.</p>
              </div>

              <div class="footer">
                <p style="margin: 0;">Warmly,</p>
                <div class="signature">
                  <p style="margin: 10px 0 0 0; font-weight: bold;">Angela Meyers</p>
                  <p class="tagline" style="margin: 5px 0;">Reducing Human Suffering</p>
                  <p class="tagline" style="margin: 5px 0;">Enhancing Human Thriving</p>
                  <p style="margin: 10px 0 0 0;"><a href="https://www.drangelameyers.com" class="website">drangelameyers.com</a></p>
                </div>
              </div>
            </div>
          </div>
        </body>
      </html>
    `

    await transporter.sendMail({
      from: process.env.GMAIL_USER || "info@drangelameyers.com",
      to: email,
      subject: `Your KLOA Assessment Results - ${result.orientation}`,
      html: emailContent,
    })

    return new Response(
      JSON.stringify({
        success: true,
        message: "Assessment report sent successfully",
        email: email,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    )
  } catch (error) {
    console.error("Error sending report:", error)
    return new Response(JSON.stringify({ error: "Failed to send report" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
