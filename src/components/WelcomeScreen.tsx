'use client'

import React from 'react'

interface WelcomeScreenProps {
  onExampleClick?: (example: string) => void
}

export default function WelcomeScreen({ onExampleClick }: WelcomeScreenProps) {
  const examples = [
    'What are the main topics covered?',
    'Summarize the key points',
    'Find information about...',
    'Compare different sections',
  ]

  return (
    <div className="flex flex-col items-center justify-center h-full min-h-96 text-center px-4">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Ask me anything about your documents
      </h1>
      <p className="text-gray-600 text-lg mb-8 max-w-2xl">
        I can help you search, analyze, and understand your documents. Try asking a question or choose from the examples below.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl w-full">
        {examples.map((example, index) => (
          <button
            key={index}
            onClick={() => onExampleClick?.(example)}
            className="p-4 text-left rounded-lg border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-colors text-gray-700 hover:text-blue-600 font-medium"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  )
}
