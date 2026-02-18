interface ProgressBarProps {
  currentStep: number
  totalSteps: number
}

const steps = ['URL Input', 'Analyze', 'Generate Spec', 'Deploy']

export default function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      {steps.map((step, index) => {
        const stepNumber = index + 1
        const isCompleted = stepNumber < currentStep
        const isActive = stepNumber === currentStep
        
        return (
          <div key={step} className="flex items-center flex-1">
            {/* Step circle */}
            <div
              className={`
                w-10 h-10 rounded-full flex items-center justify-center font-bold
                ${isActive ? 'bg-blue-600 text-white' : ''}
                ${isCompleted ? 'bg-green-500 text-white' : ''}
                ${!isActive && !isCompleted ? 'bg-gray-300 text-gray-700' : ''}
              `}
            >
              {isCompleted ? '✓' : stepNumber}
            </div>
            
            {/* Step label */}
            <div className="ml-2 text-sm font-medium text-gray-700">{step}</div>
            
            {/* Connector line */}
            {stepNumber < totalSteps && (
              <div
                className={`
                  flex-1 h-1 mx-4
                  ${isCompleted ? 'bg-green-500' : 'bg-gray-300'}
                `}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
