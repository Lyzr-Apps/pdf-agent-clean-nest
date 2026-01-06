# Component Structure & Data Flow

## Application Architecture

```
HomePage (/app/page.tsx)
├── State Management
│   ├── conversations[]
│   ├── activeConversationId
│   ├── isLoading
│   └── error
├── LocalStorage Integration
│   ├── Load on mount
│   └── Save on change
├── API Integration (/api/agent)
│   └── handleSendMessage()
└── UI Components
    ├── Header
    │   ├── App Logo
    │   ├── New Chat Button
    │   └── Settings Icon
    ├── Sidebar
    │   ├── Conversation List
    │   │   ├── Conversation Item
    │   │   │   ├── Title
    │   │   │   ├── Timestamp
    │   │   │   └── Delete Button
    │   │   └── Empty State
    │   └── Footer
    └── ChatInterface
        ├── Messages Area
        │   ├── WelcomeScreen (if empty)
        │   │   ├── Welcome Text
        │   │   └── Example Questions
        │   └── MessageBubble[] (for each message)
        │       ├── User Message
        │       │   └── Message Content
        │       └── Assistant Message
        │           ├── Message Content
        │           ├── Copy Button
        │           └── Sources Section
        │               ├── View Sources Button
        │               └── SourceCard[] (if expanded)
        │                   ├── Document Icon
        │                   ├── Document Name
        │                   ├── Page Number
        │                   └── Excerpt
        ├── Typing Indicator (if loading)
        ├── Error Message (if error)
        └── InputArea
            ├── Auto-resize Textarea
            ├── Send Button
            └── Helper Text
```

## Component Hierarchy

### Level 1: Page Component
```
HomePage
  - Manages all state
  - Handles API calls
  - Coordinates child components
  - Handles persistence
```

### Level 2: Layout Components
```
Header              - Top navigation
Sidebar             - Left conversation panel
ChatInterface       - Main chat area
```

### Level 3: Content Components
```
WelcomeScreen       - Initial display
MessageBubble       - Individual messages
SourceCard          - Document references
InputArea           - User input
```

## Data Flow

### 1. Sending a Message

```
User Input
    ↓
InputArea.onSend()
    ↓
HomePage.handleSendMessage()
    ↓
Add user message to state
    ↓
Update UI (message appears immediately)
    ↓
POST /api/agent
    ↓
Parse response
    ↓
Extract sources
    ↓
Add assistant message to state
    ↓
Update UI (response appears)
    ↓
Save to localStorage
```

### 2. Loading Conversations

```
App Start
    ↓
useEffect hook
    ↓
localStorage.getItem()
    ↓
Parse JSON
    ↓
setState(conversations)
    ↓
Set activeConversationId
    ↓
Render sidebar + first conversation
```

### 3. Switching Conversations

```
Click conversation in Sidebar
    ↓
Sidebar.onSelectConversation()
    ↓
HomePage.handleSelectConversation()
    ↓
setActiveConversationId()
    ↓
activeConversation updates
    ↓
ChatInterface re-renders with new messages
    ↓
WelcomeScreen or MessageBubbles display
```

## Props & Type System

### HomePage Props
None (root component)

```typescript
// Internal State
conversations: ChatConversation[]
activeConversationId: string | null
isLoading: boolean
error: string | null
```

### Header Props
```typescript
interface HeaderProps {
  onNewChat: () => void
  onSettings?: () => void
}
```

### Sidebar Props
```typescript
interface SidebarProps {
  conversations: ChatConversation[]
  activeConversationId: string | null
  onSelectConversation: (id: string) => void
  onDeleteConversation: (id: string) => void
}
```

### ChatInterface Props
```typescript
interface ChatInterfaceProps {
  messages: ChatMessage[]
  onSendMessage: (message: string) => void
  isLoading: boolean
  error?: string | null
}
```

### MessageBubble Props
```typescript
interface MessageBubbleProps {
  message: ChatMessage
}
```

### SourceCard Props
```typescript
interface SourceCardProps {
  source: ChatSource
}
```

### InputArea Props
```typescript
interface InputAreaProps {
  onSend: (message: string) => void
  isLoading: boolean
  disabled?: boolean
}
```

### WelcomeScreen Props
```typescript
interface WelcomeScreenProps {
  onExampleClick?: (example: string) => void
}
```

## Type Definitions

### ChatMessage
```typescript
interface ChatMessage {
  id: string                    // Unique identifier
  role: 'user' | 'assistant'   // Message sender
  content: string              // Message text
  sources?: ChatSource[]       // Document references
  timestamp: Date              // When sent
}
```

### ChatSource
```typescript
interface ChatSource {
  document: string             // Document name
  page?: string | number      // Page number
  excerpt?: string            // Relevant text
}
```

### ChatConversation
```typescript
interface ChatConversation {
  id: string                   // Unique ID
  title: string               // Display title
  messages: ChatMessage[]     // All messages
  createdAt: Date            // Created timestamp
  updatedAt: Date            // Last updated
}
```

### ChatState
```typescript
interface ChatState {
  conversations: ChatConversation[]
  activeConversationId: string | null
  isLoading: boolean
  error: string | null
}
```

## State Management Flow

```
Initial State
  ├── conversations: []
  ├── activeConversationId: null
  ├── isLoading: false
  └── error: null

On Mount
  ├── Load from localStorage
  ├── Set conversations
  └── Set activeConversationId to first conversation

On Send Message
  ├── Set isLoading: true
  ├── Add user message
  ├── Call API
  ├── Parse response
  ├── Add assistant message
  ├── Set isLoading: false
  └── Save to localStorage

On New Chat
  ├── Create conversation
  ├── Add to conversations (at start)
  ├── Set as activeConversationId
  └── Clear error

On Delete
  ├── Filter from conversations
  ├── Switch to next conversation
  └── Save to localStorage

On Error
  ├── Set error message
  ├── Set isLoading: false
  └── Show error in UI
```

## Component Lifecycle

### Page Load
1. Component mounts
2. localStorage loaded → setState
3. Sidebar renders with conversations
4. First conversation active
5. ChatInterface shows messages or welcome

### Message Send
1. User types and sends
2. Message immediately added to state
3. UI updates optimistically
4. API call made
5. Response received and parsed
6. Assistant message added
7. localStorage updated

### Conversation Switch
1. User clicks conversation
2. activeConversationId changes
3. activeConversation selector re-runs
4. ChatInterface re-renders with new messages
5. Input area clears
6. Error clears

### Delete Conversation
1. User clicks delete
2. Conversation removed from state
3. Sidebar updates
4. If active, switch to next
5. localStorage updated

## Performance Optimizations

### React Rendering
- Components don't re-render unnecessarily
- Proper dependency arrays in useEffect
- useCallback for stable function references
- Message list doesn't re-render entire array

### DOM Updates
- CSS-based hover effects (no JS animations)
- Smooth scroll uses CSS property
- Textarea resize calculated efficiently
- Minimal re-calculations

### Data Storage
- localStorage sync only on change
- No polling or interval updates
- No unnecessary state updates
- Efficient array operations (filter, map)

### Network
- Single API call per message
- Response parsed once
- No unnecessary refetches
- Proper error handling

## Event Handling

### Input Events
- onChange → update textarea value
- onKeyDown → Enter sends, Shift+Enter newline
- onClick → send button, new chat, delete

### User Interactions
- Hover → show delete button, copy button
- Click → select conversation, toggle sources
- Scroll → auto-scroll to bottom (smooth)

### System Events
- onMount → load localStorage
- onChange (conversations) → save localStorage
- onMessage (from API) → update state

## Responsive Behavior

### Desktop (1024px+)
- Sidebar: 256px wide, always visible
- Messages: Max 1024px width
- Buttons: Normal size
- Grid: 2 columns for examples

### Tablet (768px - 1023px)
- Sidebar: 240px wide
- Messages: Adapt to screen
- Buttons: Normal size
- Grid: 2 columns for examples

### Mobile (< 768px)
- Sidebar: Hidden by default (could add toggle)
- Main content: Full width
- Messages: Adapt to screen
- Buttons: Touch-friendly, larger
- Grid: 1 column for examples
- Font: Slightly smaller

## Error Boundaries

### Component Level
- InputArea handles empty input
- SourceCard handles missing fields
- MessageBubble handles no sources

### Application Level
- HomePage catches fetch errors
- API response validation
- localStorage parsing try-catch
- Error display in ChatInterface

### User Feedback
- Error message shows in red
- Error clears on action
- Helpful error text
- Console logging for debugging

## Security Considerations

### Data Protection
- API key server-side only
- No sensitive data in localStorage
- No hardcoded URLs
- Environment variables for config

### Input Validation
- Message trimmed and checked
- No HTML injection (textContent)
- Safe array operations
- Type checking with TypeScript

### API Communication
- POST method for sensitive data
- JSON.stringify for payload
- Response validation
- Error handling

## Testing Recommendations

### Unit Tests
- Component rendering
- Props validation
- Event handlers
- State updates

### Integration Tests
- Message send flow
- Conversation switching
- localStorage sync
- API integration

### E2E Tests
- Full user workflows
- Conversation management
- Error scenarios
- Responsive design

## Future Expansion

### Adding Features
1. Identify component needs
2. Create new component in `/src/components/`
3. Add props interface to types
4. Wire up in parent component
5. Add state if needed
6. Handle persistence if needed

### Example: Add Settings Panel
```typescript
// 1. Create component
// src/components/SettingsPanel.tsx

// 2. Add types
// src/types/index.ts

// 3. Wire in HomePage
// Add state, handle visibility
// Add to render

// 4. Update Header
// Add onClick handler for settings icon
```

## Summary

The application uses a clean, hierarchical component structure with clear data flow:

- **HomePage** manages all state and persistence
- **Layout components** (Header, Sidebar, ChatInterface) handle major sections
- **Content components** (MessageBubble, SourceCard, etc.) are reusable
- **Types** provide full type safety
- **Props** clearly define component contracts
- **Data flow** is unidirectional (top → bottom)
- **Events** bubble up through callbacks
- **State** updates trigger UI re-renders
- **localStorage** syncs everything

This architecture is:
- Easy to understand
- Simple to extend
- Performant for scale
- Type-safe
- Maintainable
