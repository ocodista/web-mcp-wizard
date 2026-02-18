import { useState } from 'react'
import axios from 'axios'

interface Step2Props {
  url: string
  onPaymentSuccess: () => void
  onAnalysisComplete: (analysis: any) => void
}

export default function Step2Analyze({ url, onPaymentSuccess, onAnalysisComplete }: Step2Props) {
  const [step2State, setStep2State] = useState<'pricing' | 'loading' | 'complete'>('pricing')
  const [analysis, setAnalysis] = useState(null)
  const [error, setError] = useState('')

  const handlePayment = async (plan: 'once' | 'monthly') => {
    try {
      setStep2State('loading')
      
      // Create checkout session
      const response = await axios.post('/api/checkout', { plan })
      
      if (response.data.checkoutUrl) {
        // For demo: simulate successful payment
        setTimeout(() => {
          analyzeWebsite()
        }, 1000)
      }
    } catch (err) {
      setError('Payment failed. Please try again.')
      setStep2State('pricing')
    }
  }

  const analyzeWebsite = async () => {
    try {
      setStep2State('loading')
      
      // Call analyze endpoint
      const response = await axios.post('/api/analyze', { url })
      
      setAnalysis(response.data)
      setStep2State('complete')
      onAnalysisComplete(response.data)
      onPaymentSuccess()
    } catch (err) {
      setError('Failed to analyze website. Please try again.')
      setStep2State('pricing')
    }
  }

  return (
    <div className="wizard-step max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-2">Step 2: Analyze & Payment</h2>
        <p className="text-gray-600">
          Crawl and analyze the website, then proceed with payment
        </p>
      </div>

      {step2State === 'pricing' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* One-time option */}
            <div className="border-2 border-slate-200 rounded-lg p-6 hover:border-blue-500 transition cursor-pointer" onClick={() => handlePayment('once')}>
              <h3 className="text-xl font-bold mb-2">One-time Access</h3>
              <p className="text-3xl font-bold text-blue-600 mb-4">$29</p>
              <p className="text-gray-600 text-sm mb-6">
                One-time payment for permanent access to this tool
              </p>
              <button className="btn-primary w-full">
                Pay $29
              </button>
            </div>

            {/* Monthly option */}
            <div className="border-2 border-blue-500 rounded-lg p-6 bg-blue-50">
              <div className="bg-blue-600 text-white text-xs font-bold px-3 py-1 inline-block rounded-full mb-4">
                Popular
              </div>
              <h3 className="text-xl font-bold mb-2">Monthly Subscription</h3>
              <p className="text-3xl font-bold text-blue-600 mb-4">$9<span className="text-lg text-gray-600">/mo</span></p>
              <p className="text-gray-600 text-sm mb-6">
                Cancel anytime, unlimited MCP generations
              </p>
              <button className="btn-primary w-full bg-blue-600" onClick={() => handlePayment('monthly')}>
                Subscribe $9/mo
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800">{error}</p>
            </div>
          )}
        </div>
      )}

      {step2State === 'loading' && (
        <div className="text-center py-12">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600 font-medium">Analyzing website...</p>
          </div>
        </div>
      )}

      {step2State === 'complete' && analysis && (
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800">✅ Website analyzed successfully!</p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4 space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-600">Website</p>
              <p className="font-semibold">{analysis.title}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Description</p>
              <p className="text-sm text-gray-700">{analysis.description}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Tools Detected</p>
              <p className="text-sm text-gray-700">{analysis.tools?.length || 0} tools</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Resources Detected</p>
              <p className="text-sm text-gray-700">{analysis.resources?.length || 0} resources</p>
            </div>
          </div>

          <button
            className="btn-primary w-full text-lg py-3"
            onClick={() => onPaymentSuccess()}
          >
            Generate MCP Specification →
          </button>
        </div>
      )}
    </div>
  )
}
