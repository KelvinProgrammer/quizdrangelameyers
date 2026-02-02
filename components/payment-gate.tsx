"use client"

import { useState } from "react"

interface PaymentGateProps {
  onAccessGranted: (email: string) => void
}

export default function PaymentGate({ onAccessGranted }: PaymentGateProps) {
  const [email, setEmail] = useState("")
  const [authMethod, setAuthMethod] = useState<"login" | "signup" | null>(null)
  const [paymentStep, setPaymentStep] = useState<"choose" | "payment" | "complete">("choose")

  const handleProceedToPayment = () => {
    if (email) {
      setPaymentStep("payment")
    }
  }

  const handleSimulatePayment = () => {
    // Simulate successful payment
    setPaymentStep("complete")
    setTimeout(() => {
      onAccessGranted(email)
    }, 1500)
  }

  return (
    <div className="w-full min-h-screen bg-[#F7F5F3] flex flex-col items-center justify-center px-4">
      {/* Main Container */}
      <div className="w-full max-w-md">
        {/* Header */}
        {paymentStep === "choose" && (
          <>
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-serif text-[#37322F] mb-2">Brillance Quiz</h1>
              <p className="text-[rgba(55,50,47,0.80)] font-sans">Assess your billing maturity level</p>
            </div>

            {/* Price Card */}
            <div className="bg-white rounded-lg border border-[rgba(55,50,47,0.12)] p-8 mb-6">
              <div className="text-center mb-6">
                <div className="inline-block">
                  <span className="text-4xl font-serif text-[#37322F]">$49</span>
                  <span className="text-[rgba(55,50,47,0.60)] font-sans ml-2">one-time</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#37322F]" />
                  <span className="font-sans text-[#37322F]">25-30 questions</span>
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
                  <span className="font-sans text-[#37322F]">Email delivery</span>
                </div>
              </div>

              {/* Email Input */}
              <div className="mb-6">
                <label className="block text-sm font-sans font-medium text-[#37322F] mb-2">Email address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-2 border border-[rgba(55,50,47,0.12)] rounded-lg font-sans focus:outline-none focus:border-[#37322F]"
                />
              </div>

              {/* Payment Button */}
              <button
                onClick={handleProceedToPayment}
                disabled={!email}
                className="w-full px-6 py-3 bg-[#37322F] text-white font-sans font-medium rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#2F3037] transition-colors"
              >
                Continue to Payment
              </button>
            </div>
          </>
        )}

        {paymentStep === "payment" && (
          <>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-serif text-[#37322F]">Payment Details</h2>
            </div>

            <div className="bg-white rounded-lg border border-[rgba(55,50,47,0.12)] p-8">
              <div className="mb-6 p-4 bg-[rgba(55,50,47,0.05)] rounded-lg">
                <p className="text-sm font-sans text-[rgba(55,50,47,0.80)]">
                  This is a demo. Click below to simulate payment with test card details.
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-sans font-medium text-[#37322F] mb-2">Card Number</label>
                  <input
                    type="text"
                    placeholder="4242 4242 4242 4242"
                    className="w-full px-4 py-2 border border-[rgba(55,50,47,0.12)] rounded-lg font-sans focus:outline-none focus:border-[#37322F]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-sans font-medium text-[#37322F] mb-2">Expiry</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-2 border border-[rgba(55,50,47,0.12)] rounded-lg font-sans focus:outline-none focus:border-[#37322F]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-sans font-medium text-[#37322F] mb-2">CVC</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-2 border border-[rgba(55,50,47,0.12)] rounded-lg font-sans focus:outline-none focus:border-[#37322F]"
                    />
                  </div>
                </div>
              </div>

              <div className="mb-6 p-4 bg-[rgba(55,50,47,0.05)] rounded-lg">
                <p className="text-sm font-sans font-medium text-[#37322F] mb-2">Amount: $49.00</p>
                <p className="text-xs font-sans text-[rgba(55,50,47,0.60)]">Charged to: {email}</p>
              </div>

              <button
                onClick={handleSimulatePayment}
                className="w-full px-6 py-3 bg-[#37322F] text-white font-sans font-medium rounded-full hover:bg-[#2F3037] transition-colors"
              >
                Complete Payment
              </button>

              <button
                onClick={() => setPaymentStep("choose")}
                className="w-full mt-3 px-6 py-2 border border-[rgba(55,50,47,0.12)] text-[#37322F] font-sans font-medium rounded-full hover:bg-[rgba(55,50,47,0.05)] transition-colors"
              >
                Back
              </button>
            </div>
          </>
        )}

        {paymentStep === "complete" && (
          <div className="bg-white rounded-lg border border-[rgba(55,50,47,0.12)] p-8 text-center">
            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            <h2 className="text-2xl font-serif text-[#37322F] mb-2">Payment Successful</h2>
            <p className="text-[rgba(55,50,47,0.80)] font-sans mb-6">Preparing your quiz experience...</p>

            <div className="inline-block">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#37322F]" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
