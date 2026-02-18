import { useState } from 'react'

interface Step1Props {
  onNext: (url: string) => void
}

export default function Step1URLInput({ onNext }: Step1Props) {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate URL
    try {
      new URL(url)
      setError('')
      onNext(url)
    } catch {
      setError('Please enter a valid URL (e.g., https://example.com)')
    }
  }

  return (
    <div className="wizard-step max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-2">Step 1: Enter Website URL</h2>
        <p className="text-gray-600">
          Provide the website you want to convert to an MCP specification
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Website URL
          </label>
          <input
            type="url"
            placeholder="https://example.com"
            className="input-field w-full text-lg"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />
          {error && (
            <p className="mt-2 text-red-600 text-sm">{error}</p>
          )}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-900 text-sm">
            <strong>💡 Tip:</strong> Works best with documentation sites, APIs, and content-rich websites.
          </p>
        </div>

        <button
          type="submit"
          className="btn-primary w-full text-lg py-3"
        >
          Continue to Analysis →
        </button>
      </form>
    </div>
  )
}
