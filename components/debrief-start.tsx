"use client"

import { useState } from 'react';

interface DebriefStartProps {
  onStart: () => void
}

export default function DebriefStart({ onStart }: DebriefStartProps) {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailBooking = async () => {
    setIsLoading(true);
    // Simulate sending email
    setTimeout(() => {
      setIsLoading(false);
      setShowEmailModal(false);
      setEmailInput('');
    }, 2000);
  };

  return (
    <div className="w-full min-h-screen bg-[#F7F5F3] flex flex-col items-center justify-center px-4">
      {/* Main Container */}
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-serif text-[#37322F] mb-2">
            Personalized Debrief Session
          </h1>
          <p className="text-[rgba(55,50,47,0.80)] font-sans">
            Get a comprehensive analysis of your assessment results with expert guidance
          </p>
        </div>

        {/* Info Card */}
        <div className="bg-white rounded-lg border border-[rgba(55,50,47,0.12)] p-8 mb-6">
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-serif text-[#37322F] mb-4">What's Included in Your Debrief</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#37322F] flex-shrink-0 mt-0.5" />
                  <span className="font-sans text-[#37322F]">26-question personalized assessment</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#37322F] flex-shrink-0 mt-0.5" />
                  <span className="font-sans text-[#37322F]">
                    One-on-one expert consultation with Dr. Angela Meyers
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#37322F] flex-shrink-0 mt-0.5" />
                  <span className="font-sans text-[#37322F]">Detailed analysis of your learning orientation</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#37322F] flex-shrink-0 mt-0.5" />
                  <span className="font-sans text-[#37322F]">
                    Personalized recommendations for growth and development
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#37322F] flex-shrink-0 mt-0.5" />
                  <span className="font-sans text-[#37322F]">Action plan tailored to your needs</span>
                </li>
              </ul>
            </div>

            <div className="border-t border-[rgba(55,50,47,0.12)] pt-6">
              <button
                onClick={onStart}
                className="w-full px-6 py-3 border border-[rgba(55,50,47,0.12)] text-[#37322F] font-sans font-medium rounded-full hover:bg-[rgba(55,50,47,0.05)] transition-colors"
              >
                Continue to Assessment
              </button>
            </div>
          </div>
        </div>
      </div>


    </div>
  )
}
