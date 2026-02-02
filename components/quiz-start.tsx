"use client"

interface QuizStartProps {
  onStart: () => void
  price: number
}

export default function QuizStart({ onStart, price }: QuizStartProps) {
  return (
    <div className="w-full min-h-screen bg-[#F7F5F3] flex flex-col items-center justify-center px-4">
      {/* Main Container */}
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-serif text-[#37322F] mb-2">Knower–Learner Orientation Assessment</h1>
          <p className="text-[rgba(55,50,47,0.80)] font-sans">Discover your learning orientation</p>
        </div>

        {/* Price Card */}
        <div className="bg-white rounded-lg border border-[rgba(55,50,47,0.12)] p-8 mb-6">
          <div className="text-center mb-6">
            <div className="inline-block">
              <span className="text-4xl font-serif text-[#37322F]">${price}</span>
              <span className="text-[rgba(55,50,47,0.60)] font-sans ml-2">one-time</span>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-[#37322F]" />
              <span className="font-sans text-[#37322F]">26 assessment questions</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-[#37322F]" />
              <span className="font-sans text-[#37322F]">Instant scoring</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-[#37322F]" />
              <span className="font-sans text-[#37322F]">Personalized report</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-[#37322F]" />
              <span className="font-sans text-[#37322F]">Download & email delivery</span>
            </div>
          </div>

          {/* Start Assessment Button */}
          <button
            onClick={onStart}
            className="w-full px-6 py-3 bg-[#37322F] text-white font-sans font-medium rounded-full hover:bg-[#2F3037] transition-colors"
          >
            Start the Assessment
          </button>
        </div>
      </div>
    </div>
  )
}
