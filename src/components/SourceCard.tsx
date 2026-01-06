'use client'

import React from 'react'
import { FiFile } from 'react-icons/fi'
import type { ChatSource } from '@/types'

interface SourceCardProps {
  source: ChatSource
}

export default function SourceCard({ source }: SourceCardProps) {
  return (
    <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
      <div className="flex items-start gap-3">
        <FiFile className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <p className="font-semibold text-gray-900 text-sm truncate">
              {source.document}
            </p>
            {source.page && (
              <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded flex-shrink-0">
                Page {source.page}
              </span>
            )}
          </div>
          {source.excerpt && (
            <p className="text-xs text-gray-600 line-clamp-2">
              {source.excerpt}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
