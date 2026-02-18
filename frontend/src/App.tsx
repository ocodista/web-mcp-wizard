import { useState } from 'react'
import WizardStep1 from './components/Step1URLInput'
import WizardStep2 from './components/Step2Analyze'
import WizardStep3 from './components/Step3GenerateSpec'
import WizardStep4 from './components/Step4Deploy'
import ProgressBar from './components/ProgressBar'

export default function App() {
  const [step, setStep] = useState(1)
  const [url, setUrl] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [spec, setSpec] = useState(null)
  const [hasPayment, setHasPayment] = useState(false)

  const goToStep = (newStep: number) => {
    setStep(newStep)
  }

  const handleUrlSubmit = (submittedUrl: string) => {
    setUrl(submittedUrl)
    setStep(2)
  }

  const handlePaymentSuccess = () => {
    setHasPayment(true)
    setStep(3)
  }

  const handleAnalysisComplete = (analysisData: any) => {
    setAnalysis(analysisData)
  }

  const handleSpecGenerated = (mcpSpec: any) => {
    setSpec(mcpSpec)
    setStep(4)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🧙 Web MCP Wizard
          </h1>
          <p className="text-gray-600 text-lg">
            Transform any website into an MCP specification in 4 simple steps
          </p>
        </div>

        {/* Progress Bar */}
        <ProgressBar currentStep={step} totalSteps={4} />

        {/* Wizard Steps */}
        <div className="mt-8">
          {step === 1 && (
            <WizardStep1 onNext={handleUrlSubmit} />
          )}
          
          {step === 2 && (
            <WizardStep2 
              url={url}
              onPaymentSuccess={handlePaymentSuccess}
              onAnalysisComplete={handleAnalysisComplete}
            />
          )}
          
          {step === 3 && (
            <WizardStep3 
              url={url}
              analysis={analysis}
              onSpecGenerated={handleSpecGenerated}
            />
          )}
          
          {step === 4 && (
            <WizardStep4 
              spec={spec}
              url={url}
            />
          )}
        </div>

        {/* Step Navigation */}
        {step > 1 && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => goToStep(step - 1)}
              className="btn-secondary"
            >
              ← Back
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
