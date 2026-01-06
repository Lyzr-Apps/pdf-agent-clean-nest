# Knowledge Search Chat - Setup & Usage Guide

## Quick Start

### 1. Environment Configuration

Make sure your `.env.local` file contains the Lyzr API key:

```bash
LYZR_API_KEY=your_api_key_here
```

### 2. Start the Application

```bash
npm run dev
```

The application will be available at `http://localhost:3333`

### 3. Using the Chat Application

#### Starting a Conversation

1. The app opens with a welcome screen
2. Click on one of the example questions, or type your own
3. Press Enter or click the Send button
4. Wait for the agent to process your request

#### Understanding the Interface

**Header**
- App logo and title on the left
- "New Chat" button to start a fresh conversation
- Settings icon for future options

**Left Sidebar**
- Shows all your conversations
- Click any conversation to view it
- Hover to see delete button
- Relative timestamps (e.g., "2m ago")

**Main Chat Area**
- Your messages appear right-aligned in light blue
- Agent responses appear left-aligned in white
- Typing indicator shows when agent is thinking
- Messages auto-scroll to the latest one

**Message Actions**
- Click the copy icon to copy response text
- Click "View Sources" to expand source citations
- Source cards show document name, page, and excerpt

**Input Field**
- Type your question here
- Press Enter to send, Shift+Enter for new line
- Send button is disabled when input is empty
- Shows helpful hint text

#### Managing Conversations

**Create New Conversation**
- Click "New Chat" button in header
- Or start typing in an empty chat

**Switch Between Conversations**
- Click any conversation in the sidebar
- Your message history loads automatically

**Delete Conversation**
- Hover over conversation in sidebar
- Click the trash icon that appears
- Conversation is permanently removed

**Clear All Conversations**
- Manually delete each conversation
- Or clear browser storage (localStorage)

## Features Breakdown

### Chat Features

- **Conversation Memory**: Each chat maintains full conversation history for context
- **Message Threading**: Follow the complete conversation flow
- **Timestamps**: Each message shows when it was sent
- **Auto-Save**: Conversations are saved automatically

### Response Features

- **Source Citations**: See which documents informed the response
- **Document References**: View document name and page number
- **Excerpts**: Read relevant text from the source
- **Copy to Clipboard**: Easily copy responses for use elsewhere

### UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark/Light Text**: High contrast for readability
- **Hover Effects**: Interactive feedback on all buttons
- **Smooth Animations**: Typing indicator and auto-scroll
- **Error Messages**: Clear feedback if something goes wrong

## API Integration Details

### How Messages Are Sent

When you send a message:

1. Message appears immediately in chat (optimistic UI)
2. API call is made to `/api/agent` endpoint
3. Message is marked as sent by user
4. Agent processes the request (typing indicator shows)
5. Response appears in chat when ready
6. Sources are automatically extracted and displayed

### Response Parsing

The system intelligently parses agent responses:

- Handles JSON-formatted responses
- Extracts plain text responses
- Parses source information automatically
- Gracefully handles malformed responses
- Shows raw response on parse errors

### Error Handling

If an error occurs:

- Error message displays in red below chat
- Chat remains usable
- You can try again with same or different message
- Error clears when you switch conversations

## Troubleshooting

### No Response from Agent

**Problem**: Message sent but no response appears

**Solutions**:
1. Check browser console (F12) for error messages
2. Verify `LYZR_API_KEY` is set in `.env.local`
3. Check network tab for failed requests
4. Refresh page and try again

### Conversations Not Saving

**Problem**: Conversations disappear after refresh

**Solutions**:
1. Check browser localStorage is enabled
2. Check you haven't exceeded storage quota
3. Try clearing browser cache
4. Use private/incognito mode to test

### Slow Response Times

**Problem**: Agent takes very long to respond

**Causes**:
- Complex questions requiring deep analysis
- Large knowledge base being searched
- Network latency

**Solutions**:
1. Try simpler, more specific questions
2. Break down complex questions into parts
3. Check network connection speed

### Messages Duplicating

**Problem**: Same message appears twice

**Solutions**:
1. Refresh the page
2. Clear browser cache
3. Check localStorage for corrupted data

## Data Storage

### What's Stored

- Conversation titles and IDs
- Message content (user questions and agent responses)
- Message timestamps
- Source information
- No personal data or credentials

### Where It's Stored

- Browser localStorage (local device only)
- Not sent to any server
- Survives browser refresh
- Deleted if you clear browser data

### Clearing Data

To delete all conversations:

1. **Option 1**: Delete through app
   - Delete each conversation individually
   - Or clear via Settings (when available)

2. **Option 2**: Clear browser storage
   - Open DevTools (F12)
   - Application tab → LocalStorage
   - Delete `knowledge_search_conversations` key
   - Refresh page

## Keyboard Shortcuts

- **Enter**: Send message
- **Shift+Enter**: New line in input
- **Escape**: (Future: close modal/popover)

## Performance Tips

- Keep conversation history relatively short (100+ messages still work fine)
- Delete old conversations you don't need
- Clear browser cache periodically
- Use incognito mode if you want fresh start

## Browser Support

Tested and working on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Chrome
- Mobile Safari

## Getting Help

If you encounter issues:

1. Check browser console (F12 → Console tab)
2. Look for error messages in chat interface
3. Check network requests (F12 → Network tab)
4. Verify environment variables are set
5. Try the application in a different browser

## Advanced Configuration

### Custom Agent ID

To use a different agent, edit `/app/page.tsx`:

```typescript
const AGENT_ID = 'your-agent-id-here'
```

### Storage Key

To use different storage location:

```typescript
const STORAGE_KEY = 'your-storage-key'
```

### API Endpoint

The API endpoint is automatically configured:
- Development: `http://localhost:3333/api/agent`
- Production: Same endpoint (relative path)

## Next Steps

1. Send your first message
2. Try asking follow-up questions
3. Explore source citations
4. Create multiple conversations
5. Switch between conversations

Enjoy using Knowledge Search Chat!
