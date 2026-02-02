'use client'

import Link from 'next/link'

export default function AssessmentLanding() {
  return (
    <div className="w-full bg-[#F7F5F3]">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <div className="max-w-3xl w-full text-center">
          <h1 className="text-5xl md:text-6xl font-serif text-[#37322F] mb-6 leading-tight">
            Discover your Knower–Learner pattern
          </h1>
          <p className="text-xl text-[rgba(55,50,47,0.80)] font-sans mb-8 leading-relaxed">
            The Knower–Learner Assessment helps you understand how you tend to approach learning, decision-making, and collaboration. In about 10 minutes, you'll receive an instant, personalized report that highlights your strengths, blind spots, and actionable recommendations.
          </p>

          <div className="bg-white rounded-lg border border-[rgba(55,50,47,0.12)] p-8 mb-12">
            <h2 className="text-2xl font-serif text-[#37322F] mb-6">You'll get:</h2>
            <ul className="space-y-3 text-left">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#37322F] flex-shrink-0" />
                <span className="text-[rgba(55,50,47,0.80)] font-sans">A one-time assessment experience</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#37322F] flex-shrink-0" />
                <span className="text-[rgba(55,50,47,0.80)] font-sans">Instant results</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#37322F] flex-shrink-0" />
                <span className="text-[rgba(55,50,47,0.80)] font-sans">A downloadable report sent to your email</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#37322F] flex-shrink-0" />
                <span className="text-[rgba(55,50,47,0.80)] font-sans">Optional 60-minute debrief with Dr. Angela C. Meyers</span>
              </li>
            </ul>
          </div>

          <p className="text-lg text-[rgba(55,50,47,0.80)] font-sans mb-8">
            Choose your option below to begin.
          </p>
        </div>
      </section>

      {/* Pricing Cards Section */}
      <section className="px-4 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif text-[#37322F] mb-12 text-center">Choose Your Path</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Card 1: Assessment Only */}
            <div className="border border-[rgba(55,50,47,0.12)] rounded-lg p-8 hover:shadow-lg transition-shadow">
              <h3 className="text-3xl font-serif text-[#37322F] mb-2">Assessment + Report</h3>
              <div className="mb-6">
                <span className="text-5xl font-serif text-[#37322F]">$99</span>
              </div>
              <p className="text-[rgba(55,50,47,0.80)] font-sans mb-8">
                Perfect if you want quick clarity and a practical, personalized report you can use immediately.
              </p>
              
              <div className="bg-[#F7F5F3] rounded-lg p-6 mb-8">
                <h4 className="font-serif text-[#37322F] mb-4 font-semibold">Includes:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#37322F] flex-shrink-0 mt-0.5" />
                    <span className="font-sans text-[#37322F]">One-time access to the assessment (no retakes)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#37322F] flex-shrink-0 mt-0.5" />
                    <span className="font-sans text-[#37322F]">Instant results on-screen</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#37322F] flex-shrink-0 mt-0.5" />
                    <span className="font-sans text-[#37322F]">Your full report delivered by email (downloadable)</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/quiz"
                className="block w-full px-6 py-3 bg-[#37322F] text-white font-sans font-medium rounded-full hover:bg-[#2F3037] transition-colors text-center"
              >
                Purchase Assessment ($99)
              </Link>
            </div>

            {/* Card 2: Assessment + Debrief */}
            <div className="border-2 border-[#37322F] rounded-lg p-8 shadow-lg relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#37322F] text-white px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </div>
              
              <h3 className="text-3xl font-serif text-[#37322F] mb-2">Assessment + Report + 1:1 Debrief</h3>
              <div className="mb-6">
                <span className="text-5xl font-serif text-[#37322F]">$299</span>
              </div>
              <p className="text-[rgba(55,50,47,0.80)] font-sans mb-8">
                Ideal if you want help interpreting your results and turning insights into a concrete plan.
              </p>
              
              <div className="bg-[#F7F5F3] rounded-lg p-6 mb-8">
                <h4 className="font-serif text-[#37322F] mb-4 font-semibold">Includes everything in Option 1, plus:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#37322F] flex-shrink-0 mt-0.5" />
                    <span className="font-sans text-[#37322F]">A 60-minute debrief with Dr. Angela C. Meyers</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#37322F] flex-shrink-0 mt-0.5" />
                    <span className="font-sans text-[#37322F]">Guidance on what your results mean in real life and work</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#37322F] flex-shrink-0 mt-0.5" />
                    <span className="font-sans text-[#37322F]">Time for questions and personalized next steps</span>
                  </li>
                </ul>
                <p className="text-sm text-[rgba(55,50,47,0.60)] font-sans mt-4 pt-4 border-t border-[rgba(55,50,47,0.12)]">
                  After purchase, you'll be able to schedule your debrief using the booking link.
                </p>
              </div>

              <Link
                href="/debrief"
                className="block w-full px-6 py-3 bg-[#37322F] text-white font-sans font-medium rounded-full hover:bg-[#2F3037] transition-colors text-center"
              >
                Purchase + Schedule Debrief ($299)
              </Link>
            </div>
          </div>

          {/* Before You Begin Section */}
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-serif text-[#37322F] mb-6">Before you begin</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-[#37322F] text-white flex items-center justify-center flex-shrink-0 mt-1 font-bold text-sm">1</div>
                <div>
                  <h4 className="font-serif text-[#37322F] mb-1">One attempt only</h4>
                  <p className="text-[rgba(55,50,47,0.80)] font-sans">This assessment is designed to be taken once for the most accurate snapshot of your current pattern.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-[#37322F] text-white flex items-center justify-center flex-shrink-0 mt-1 font-bold text-sm">2</div>
                <div>
                  <h4 className="font-serif text-[#37322F] mb-1">Check your email</h4>
                  <p className="text-[rgba(55,50,47,0.80)] font-sans">Your report will be sent to the email address you provide at checkout.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-[#37322F] text-white flex items-center justify-center flex-shrink-0 mt-1 font-bold text-sm">3</div>
                <div>
                  <h4 className="font-serif text-[#37322F] mb-1">Timing</h4>
                  <p className="text-[rgba(55,50,47,0.80)] font-sans">Please set aside a few uninterrupted minutes to complete it in one sitting.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="px-4 py-20 bg-[#37322F] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-serif mb-6">Ready to get your results?</h2>
          <p className="text-xl font-sans mb-12 text-[rgba(255,255,255,0.90)]">
            Choose your option and begin the Knower–Learner Assessment now.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link
              href="/quiz"
              className="px-8 py-4 bg-white text-[#37322F] font-sans font-medium rounded-full hover:bg-[rgba(255,255,255,0.90)] transition-colors"
            >
              Purchase Assessment ($99)
            </Link>
            <Link
              href="/debrief"
              className="px-8 py-4 border-2 border-white text-white font-sans font-medium rounded-full hover:bg-white/10 transition-colors"
            >
              Purchase + Schedule Debrief ($299)
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
