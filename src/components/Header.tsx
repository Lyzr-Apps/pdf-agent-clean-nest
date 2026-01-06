'use client'

import React from 'react'
import { FiPlus, FiSettings } from 'react-icons/fi'

interface HeaderProps {
  onNewChat: () => void
  onSettings?: () => void
}

export default function Header({ onNewChat, onSettings }: HeaderProps) {
  return (
    <header className="bg-blue-900 text-white px-6 py-4 flex items-center justify-between border-b border-blue-800">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold">
          K
        </div>
        <h1 className="text-xl font-bold">Knowledge Search</h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onNewChat}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-800 hover:bg-blue-700 transition-colors font-medium"
        >
          <FiPlus className="w-5 h-5" />
          <span className="hidden sm:inline">New Chat</span>
        </button>
        {onSettings && (
          <button
            onClick={onSettings}
            className="p-2 hover:bg-blue-800 rounded-lg transition-colors"
            title="Settings"
          >
            <FiSettings className="w-5 h-5" />
          </button>
        )}
      </div>
    </header>
  )
}
