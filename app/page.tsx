/**
 * MAIN PAGE - Knowledge Search Chat Application
 *
 * FILE STRUCTURE (DO NOT CHANGE):
 * - app/page.tsx       ← YOU ARE HERE - main page
 * - app/layout.tsx     ← root layout (pre-configured)
 * - app/error.tsx      ← error boundary (pre-configured)
 * - app/not-found.tsx  ← 404 page (pre-configured)
 * - app/loading.tsx    ← loading state (pre-configured)
 * - app/api/           ← API routes
 * - src/components/ui/ ← shadcn/ui components
 * - src/lib/utils.ts   ← cn() helper
 *
 * ⚠️ NEVER create src/app/ - files go in app/ directly!
 * ⚠️ NEVER create error.tsx, not-found.tsx - use the ones here!
 * ⚠️ NEVER import from 'next/document' - App Router doesn't use it!
 */

'use client'

import { useState, useEffect, useCallback } from 'react'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import ChatInterface from '@/components/ChatInterface'
import type { ChatConversation, ChatMessage, ChatSource, ChatAgentResponse } from '@/types'

// Constants
const AGENT_ID = '695d705132e7bb62a51c79d7'
const STORAGE_KEY = 'knowledge_search_conversations'

export default function HomePage() {
  const [conversations, setConversations] = useState<ChatConversation[]>([])
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load conversations from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setConversations(parsed)
        if (parsed.length > 0) {
          setActiveConversationId(parsed[0].id)
        }
      } catch (e) {
        console.error('Failed to load conversations:', e)
      }
    }
  }, [])

  // Save conversations to localStorage whenever they change
  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations))
    }
  }, [conversations])

  // Get active conversation
  const activeConversation = conversations.find(
    (c) => c.id === activeConversationId
  )

  // Generate a title from the first message
  const generateTitle = (message: string): string => {
    const cleaned = message.replace(/^(ask|tell|show|find|what|when|where|why|how)\s+/i, '')
    return cleaned.slice(0, 50) + (cleaned.length > 50 ? '...' : '')
  }

  // Generate unique ID
  const generateId = (): string => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  // Create a new conversation
  const createNewConversation = useCallback((): string => {
    const newConversation: ChatConversation = {
      id: generateId(),
      title: 'New Conversation',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setConversations((prev) => [newConversation, ...prev])
    setActiveConversationId(newConversation.id)
    setError(null)
    return newConversation.id
  }, [])

  // Send a message to the agent
  const handleSendMessage = useCallback(
    async (userMessage: string) => {
      if (!userMessage.trim()) return

      // Create new conversation if none exists
      let conversationId = activeConversationId
      if (!conversationId) {
        conversationId = createNewConversation()
      }

      setIsLoading(true)
      setError(null)

      try {
        // Add user message
        const userMsg: ChatMessage = {
          id: generateId(),
          role: 'user',
          content: userMessage,
          timestamp: new Date(),
        }

        setConversations((prev) =>
          prev.map((conv) => {
            if (conv.id === conversationId) {
              return {
                ...conv,
                messages: [...conv.messages, userMsg],
                title:
                  conv.messages.length === 0
                    ? generateTitle(userMessage)
                    : conv.title,
                updatedAt: new Date(),
              }
            }
            return conv
          })
        )

        // Call the agent API
        const response = await fetch('/api/agent', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            agent_id: AGENT_ID,
            message: userMessage,
            session_id: conversationId,
          }),
        })

        if (!response.ok) {
          throw new Error(`API error: ${response.statusText}`)
        }

        const data = await response.json()

        if (!data.success) {
          throw new Error(data.error || 'Failed to get response from agent')
        }

        // Parse the response
        let responseText = ''
        let sources: ChatSource[] = []

        const agentResponse = data.response

        // Handle different response formats
        if (typeof agentResponse === 'string') {
          responseText = agentResponse
        } else if (typeof agentResponse === 'object' && agentResponse !== null) {
          // Try different possible response fields
          responseText =
            agentResponse.response ||
            agentResponse.answer ||
            agentResponse.message ||
            agentResponse.result ||
            JSON.stringify(agentResponse)

          // Extract sources if available
          if (agentResponse.sources && Array.isArray(agentResponse.sources)) {
            sources = agentResponse.sources
          }
        }

        // Add agent response
        const assistantMsg: ChatMessage = {
          id: generateId(),
          role: 'assistant',
          content: responseText,
          sources: sources.length > 0 ? sources : undefined,
          timestamp: new Date(),
        }

        setConversations((prev) =>
          prev.map((conv) => {
            if (conv.id === conversationId) {
              return {
                ...conv,
                messages: [...conv.messages, assistantMsg],
                updatedAt: new Date(),
              }
            }
            return conv
          })
        )
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'An unknown error occurred'
        setError(errorMessage)
        console.error('Chat error:', err)
      } finally {
        setIsLoading(false)
      }
    },
    [activeConversationId, createNewConversation]
  )

  // Handle new chat
  const handleNewChat = () => {
    createNewConversation()
  }

  // Select a conversation
  const handleSelectConversation = (id: string) => {
    setActiveConversationId(id)
    setError(null)
  }

  // Delete a conversation
  const handleDeleteConversation = (id: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== id))
    if (activeConversationId === id) {
      const remaining = conversations.filter((c) => c.id !== id)
      setActiveConversationId(remaining.length > 0 ? remaining[0].id : null)
    }
  }

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={handleSelectConversation}
        onDeleteConversation={handleDeleteConversation}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <Header onNewChat={handleNewChat} />
        <ChatInterface
          messages={activeConversation?.messages || []}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          error={error}
        />
      </div>
    </div>
  )
}
