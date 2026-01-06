'use client'

import React, { useState } from 'react'
import { FiCopy, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import SourceCard from './SourceCard'
import type { ChatMessage } from '@/types'

interface MessageBubbleProps {
  message: ChatMessage
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const [showSources, setShowSources] = useState(false)
  const [copied, setCopied] = useState(false)

  const isUser = message.role === 'user'

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`max-w-xs md:max-w-md lg:max-w-2xl ${
          isUser
            ? 'bg-blue-100 text-gray-900 rounded-tl-lg rounded-tr-lg rounded-bl-lg'
            : 'bg-white border border-gray-200 rounded-tl-lg rounded-tr-lg rounded-br-lg'
        } p-4`}
      >
        {/* Message content */}
        <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>

        {/* Action buttons for assistant messages */}
        {!isUser && (
          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-200">
            <button
              onClick={handleCopy}
              className="p-1.5 hover:bg-gray-100 rounded transition-colors text-gray-600 hover:text-gray-900"
              title="Copy message"
            >
              <FiCopy className="w-4 h-4" />
            </button>
            {copied && (
              <span className="text-xs text-green-600">Copied!</span>
            )}
          </div>
        )}

        {/* Sources section for assistant messages */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <button
              onClick={() => setShowSources(!showSources)}
              className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              {showSources ? (
                <>
                  <FiChevronUp className="w-4 h-4" />
                  Hide Sources ({message.sources.length})
                </>
              ) : (
                <>
                  <FiChevronDown className="w-4 h-4" />
                  View Sources ({message.sources.length})
                </>
              )}
            </button>

            {showSources && (
              <div className="mt-3 space-y-2">
                {message.sources.map((source, index) => (
                  <SourceCard key={index} source={source} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
