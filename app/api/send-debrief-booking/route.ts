import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.GMAIL_USER || "info@drangelameyers.com",
    pass: process.env.GMAIL_PASS || "fbofxnbcpmhhqrbu",
  },
})

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email) {
      return new Response(JSON.stringify({ error: "Email is required" }), {
        status: 400,
      })
    }

    const bookingLink = "https://calendar.app.google/XjogvWHfGcEiLvm46"

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: 'Georgia', serif; line-height: 1.6; color: #37322F; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 0 auto; background-color: #f9f9f9; padding: 20px; }
    .content { background-color: white; padding: 30px; }
    .section { margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid rgba(55,50,47,0.12); }
    .section:last-child { border-bottom: none; }
    h2 { color: #37322F; margin: 0 0 15px 0; font-size: 18px; }
    h3 { color: #37322F; margin: 15px 0 10px 0; font-size: 16px; }
    p { margin: 10px 0; }
    .booking-box { background: rgba(55,50,47,0.05); padding: 20px; border-radius: 8px; margin: 15px 0; text-align: center; }
    .booking-link { display: inline-block; background-color: #37322F; color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; margin-top: 10px; font-weight: bold; }
    .booking-link:hover { background-color: #2F3037; }
    .prepare-box { background: rgba(55,50,47,0.05); padding: 15px; border-radius: 8px; margin: 15px 0; }
    .prepare-box ol { padding-left: 20px; margin: 10px 0; }
    .prepare-box li { margin: 8px 0; }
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
        <p>Your results are ready, and your personalized report is included below. Since you selected the Assessment + Debrief option, you can also book your 60-minute 1:1 session with Dr. Angela C. Meyers.</p>
      </div>

      <div class="section">
        <h2>Book Your 60-Minute Debrief</h2>
        <div class="booking-box">
          <p>Use this link to schedule your session:</p>
          <a href="${bookingLink}" class="booking-link" target="_blank">Schedule Your Debrief Appointment</a>
        </div>
      </div>

      <div class="section">
        <h2>How to Prepare</h2>
        <div class="prepare-box">
          <p>To make the most of our time together:</p>
          <ol>
            <li>Bring 1–2 situations (work or life) where you want to apply your results.</li>
            <li>Note any questions or "that's so me" moments from the report.</li>
          </ol>
        </div>
      </div>

      <div class="section">
        <p>Looking forward to talking with you,</p>
      </div>

      <div class="footer">
        <div class="signature">
          <p style="margin: 0; font-weight: bold;">Angela Meyers</p>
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
      subject: "Your Debrief Booking Link - Schedule Your Session",
      html: htmlContent,
    })

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
    })
  } catch (error) {
    console.error("Error sending email:", error)
    return new Response(JSON.stringify({ error: "Failed to send email" }), {
      status: 500,
    })
  }
}
