import { useState, useEffect } from 'react'
import axios from 'axios'

interface Step3Props {
  url: string
  analysis: any
  onSpecGenerated: (spec: any) => void
}

export default function Step3GenerateSpec({ url, analysis, onSpecGenerated }: Step3Props) {
  const [spec, setSpec] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    generateSpec()
  }, [])

  const generateSpec = async () => {
    try {
      setLoading(true)
      const response = await axios.post('/api/generate-spec', {
        analysis,
      })
      setSpec(response.data)
      onSpecGenerated(response.data)
    } catch (err) {
      setError('Failed to generate MCP spec. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    if (spec) {
      navigator.clipboard.writeText(JSON.stringify(spec, null, 2))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (loading) {
    return (
      <div className="wizard-step max-w-4xl mx-auto">
        <div className="text-center py-12">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600 font-medium">Generating MCP specification...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="wizard-step max-w-4xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{error}</p>
        </div>
        <button onClick={generateSpec} className="btn-primary mt-4">
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="wizard-step max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-2">Step 3: Generated MCP Specification</h2>
        <p className="text-gray-600">
          Here's your MCP spec. Review and copy it below.
        </p>
      </div>

      {spec && (
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800">✅ MCP specification generated!</p>
          </div>

          {/* Spec Preview */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">MCP Specification (JSON)</h3>
              <button
                onClick={copyToClipboard}
                className={`text-sm px-3 py-1 rounded font-medium transition ${
                  copied
                    ? 'bg-green-600 text-white'
                    : 'bg-slate-200 text-slate-900 hover:bg-slate-300'
                }`}
              >
                {copied ? '✓ Copied!' : '📋 Copy'}
              </button>
            </div>
            
            <div className="bg-slate-900 text-slate-50 rounded-lg p-4 font-mono text-sm overflow-x-auto max-h-96 overflow-y-auto">
              <pre>{JSON.stringify(spec, null, 2)}</pre>
            </div>
          </div>

          {/* Spec Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-600 mb-2">Name</p>
              <p className="font-semibold">{spec.name}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-600 mb-2">Version</p>
              <p className="font-semibold">{spec.version}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-600 mb-2">Tools</p>
              <p className="font-semibold">{spec.tools?.length || 0}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-600 mb-2">Resources</p>
              <p className="font-semibold">{spec.resources?.length || 0}</p>
            </div>
          </div>

          {/* Tools List */}
          {spec.tools && spec.tools.length > 0 && (
            <div>
              <h4 className="font-bold mb-3">Available Tools:</h4>
              <div className="space-y-2">
                {spec.tools.map((tool: any, idx: number) => (
                  <div key={idx} className="bg-slate-50 rounded-lg p-3">
                    <p className="font-medium text-blue-600">{tool.name}</p>
                    <p className="text-sm text-gray-600">{tool.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={() => onSpecGenerated(spec)}
            className="btn-primary w-full text-lg py-3"
          >
            Deploy & Get Code →
          </button>
        </div>
      )}
    </div>
  )
}
