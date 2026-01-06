# Knowledge Search Chat Application

A professional Next.js chat application for searching and analyzing documents using an AI knowledge search agent.

## Features

- **Chat Interface**: Clean, intuitive chat application with real-time message streaming
- **Conversation History**: Full conversation persistence in the left sidebar
- **Source Citations**: View documents and excerpts that informed the agent's response
- **Auto-Scrolling**: Messages automatically scroll to the latest message
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Local Storage**: Conversations are automatically saved to browser storage
- **Error Handling**: Graceful error messages when issues occur
- **Typing Indicator**: Visual feedback showing when the agent is responding

## Project Structure

```
/app
  /page.tsx                 - Main chat page (client component)
  /layout.tsx              - Root layout with metadata
  /api/agent/route.ts      - Agent API handler (pre-configured)

/src
  /components
    /ChatInterface.tsx      - Main chat area with messages
    /Header.tsx           - Top navigation bar
    /Sidebar.tsx          - Left sidebar with conversation history
    /MessageBubble.tsx    - Individual message rendering
    /SourceCard.tsx       - Document source display
    /InputArea.tsx        - Text input and send button
    /WelcomeScreen.tsx    - Initial welcome message
    /ui/*                 - Shadcn/ui components

  /types
    /index.ts             - TypeScript interfaces for chat data

  /lib
    /utils.ts             - Utility functions
    /jsonParser.ts        - JSON parsing for agent responses
    /agent-fetch-interceptor.ts - Error handling interceptor

  /hooks
    - Custom React hooks

/styles
  /globals.css            - Global Tailwind CSS configuration
```

## Component Details

### ChatInterface.tsx
Main chat container that manages:
- Message display with auto-scrolling
- Typing indicator animation
- Error message display
- Welcome screen for new conversations

### Header.tsx
Top navigation with:
- App logo and title
- "New Chat" button to start fresh conversation
- Settings icon (expandable for future features)
- Deep blue (#1a365d) professional styling

### Sidebar.tsx
Left panel showing:
- List of all conversations
- Active conversation highlighting
- Relative timestamps (e.g., "2m ago", "yesterday")
- Delete button for removing conversations
- Empty state when no conversations exist

### MessageBubble.tsx
Individual message rendering with:
- Different styling for user vs. assistant messages
- User messages: light blue (#dbeafe) right-aligned
- Assistant messages: white with border, left-aligned
- Copy message button for responses
- Collapsible sources section

### SourceCard.tsx
Document source display showing:
- Document icon and name
- Page number (if available)
- Relevant excerpt preview
- Subtle border and hover effects

### InputArea.tsx
Message input section featuring:
- Auto-expanding textarea
- Placeholder guidance text
- Send button (disabled when empty)
- Enter to send, Shift+Enter for new line
- Loading state during API call

### WelcomeScreen.tsx
Initial screen with:
- Welcome message
- Example questions grid
- Clickable examples to populate input

## Color Scheme

- **Primary Blue**: #1a365d (deep blue - header, buttons)
- **Light Blue**: #dbeafe (user message background)
- **White**: #ffffff (assistant messages)
- **Light Gray**: #f3f4f6 (sidebar background)
- **Dark Gray**: #1f2937 (body text)
- **Border**: #e5e7eb (borders and dividers)

## State Management

The application uses React hooks for state management:

- **conversations**: Array of all conversations with their messages
- **activeConversationId**: Currently selected conversation
- **isLoading**: API request loading state
- **error**: Error message display

Conversations are automatically synced with browser localStorage for persistence.

## API Integration

### Endpoint: `/api/agent`

**Request:**
```json
{
  "agent_id": "695d705132e7bb62a51c79d7",
  "message": "User's question",
  "session_id": "conversation-id-for-context"
}
```

**Response:**
```json
{
  "success": true,
  "response": "Agent's answer text or object",
  "sources": [
    {
      "document": "Document Name",
      "page": "123",
      "excerpt": "Relevant text excerpt"
    }
  ],
  "timestamp": "2024-01-06T12:00:00Z"
}
```

The API handler includes robust JSON parsing to handle various response formats from the agent.

## Key Features Implementation

### 1. Conversation Management
- Each conversation has a unique ID, title, and timestamp
- Titles are auto-generated from the first message
- Conversations are stored in localStorage and loaded on app start
- Users can select previous conversations from the sidebar
- Delete button removes conversations permanently

### 2. Message Handling
- Messages include user/assistant role, content, and timestamp
- Assistant messages can include source citations
- Auto-scroll to latest message on each new message
- Typing indicator shows agent is processing

### 3. Error Handling
- Network errors are caught and displayed
- Invalid responses show graceful error messages
- Errors don't prevent further messages
- Error state clears when starting new conversation

### 4. Responsive Design
- Sidebar and main content stack on mobile
- Text input scales appropriately
- Messages adapt to screen size (max width increases)
- Touch-friendly button sizes

## Usage

1. **Start a conversation**: Click "New Chat" or send first message
2. **Ask questions**: Type in the input field, press Enter or click Send
3. **View sources**: Click "View Sources" on agent responses
4. **Switch conversations**: Click any item in the sidebar
5. **Delete conversation**: Hover over sidebar item and click trash icon
6. **Copy response**: Click copy icon on agent messages

## Data Persistence

All conversations are saved to browser localStorage under the key `knowledge_search_conversations`. This means:

- Conversations persist across browser sessions
- Users can browse history at any time
- Data is stored locally (not sent to server)
- Clearing browser data will delete conversations

## Performance Optimizations

- Messages are stored in state, not re-rendered unnecessarily
- Auto-scroll uses smooth behavior for better UX
- Text input textarea auto-resizes to content
- Hover effects are CSS-based for efficiency
- Components are properly memoized where needed

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development Notes

- Built with Next.js 15+ and React 18+
- TypeScript for type safety
- Tailwind CSS for styling
- React Icons for SVG icons
- No external UI libraries required (custom components)
- No toast/notification library (clean, minimal design)

## Configuration

The agent is configured with:
- **Agent ID**: `695d705132e7bb62a51c79d7`
- **RAG Knowledge Base**: `695d704cbb92cd00acf84813`
- **API Key**: Set via `LYZR_API_KEY` environment variable

## Future Enhancements

Potential additions without changing core structure:
- Search/filter conversations
- Rename conversations
- Export conversation history
- Dark mode theme toggle
- Settings panel for preferences
- File upload for document analysis
- Conversation sharing features
