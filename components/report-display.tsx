"use client"

import type { KLOAResult, KLOASubscaleResult } from "@/lib/quiz-data"

interface ReportDisplayProps {
  result: KLOAResult
  scoreData: { totalScore: number; subscales: KLOASubscaleResult[] }
}

export default function ReportDisplay({ result, scoreData }: ReportDisplayProps) {
  return (
    <div className="space-y-8 mb-8">
      {/* Result Header */}
      <div className="bg-white rounded-lg border border-[rgba(55,50,47,0.12)] p-8 md:p-12">
        <h2 className="text-2xl md:text-3xl font-serif text-[#37322F] mb-6">Your Orientation</h2>
        <p className="text-lg text-[rgba(55,50,47,0.80)] font-sans leading-relaxed">{result.description}</p>
      </div>

      {/* Subscale Results */}
      <div className="bg-white rounded-lg border border-[rgba(55,50,47,0.12)] p-8 md:p-12">
        <h3 className="text-xl font-serif text-[#37322F] mb-8">Subscale Breakdown</h3>

        <div className="space-y-6">
          {scoreData.subscales.map((subscale) => (
            <div key={subscale.name}>
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-serif text-[#37322F] font-medium">{subscale.name}</h4>
                <span className="text-sm font-sans text-[rgba(55,50,47,0.60)]">
                  {subscale.score} / {subscale.maxScore}
                </span>
              </div>

              <div className="w-full bg-[rgba(55,50,47,0.12)] rounded-full h-3">
                <div
                  className="bg-[#37322F] h-3 rounded-full transition-all duration-300"
                  style={{
                    width: `${subscale.percentage}%`,
                  }}
                />
              </div>

              <p className="text-xs font-sans text-[rgba(55,50,47,0.60)] mt-2">
                {subscale.percentage}% Learner-oriented
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-lg border border-[rgba(55,50,47,0.12)] p-8 md:p-12">
        <h3 className="text-xl font-serif text-[#37322F] mb-6">Recommendations for Growth</h3>

        <div className="space-y-4">
          {result.recommendations.map((recommendation, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-6 h-6 rounded-full bg-[#37322F] flex items-center justify-center">
                  <span className="text-white text-xs font-sans font-medium">{index + 1}</span>
                </div>
              </div>
              <div>
                <p className="text-[rgba(55,50,47,0.80)] font-sans">{recommendation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Orientation Reference */}
      <div className="bg-[rgba(55,50,47,0.05)] rounded-lg border border-[rgba(55,50,47,0.12)] p-6 md:p-8">
        <h3 className="text-lg font-serif text-[#37322F] mb-4">Orientation Scale</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { range: "26–54", level: "Knower", desc: "Prioritizes expertise" },
            { range: "55–69", level: "Knower-leaning", desc: "Expertise-focused" },
            { range: "70–86", level: "Balanced", desc: "Integrates both" },
            { range: "87–101", level: "Learner-leaning", desc: "Growth-focused" },
            { range: "102–130", level: "Learner", desc: "Driven by curiosity" },
          ].map((item) => (
            <div
              key={item.range}
              className={`p-3 rounded-lg text-center border ${
                result.orientation === item.level
                  ? "bg-[#37322F] text-white border-[#37322F]"
                  : "bg-white border-[rgba(55,50,47,0.12)]"
              }`}
            >
              <div className="text-xs font-sans font-medium mb-1">{item.range}</div>
              <div className="text-sm font-serif font-bold">{item.level}</div>
              <div
                className={`text-xs mt-1 ${result.orientation === item.level ? "text-white" : "text-[rgba(55,50,47,0.60)]"}`}
              >
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
