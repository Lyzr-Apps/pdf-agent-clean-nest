# Quick Start - Knowledge Search Chat Application

## 30-Second Setup

1. **Ensure API Key is Set**
   ```bash
   echo $LYZR_API_KEY  # Should show your API key
   ```

2. **Start the App**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   ```
   http://localhost:3333
   ```

4. **Start Chatting**
   - Type your question
   - Press Enter or click Send
   - Wait for response
   - Click "View Sources" to see document references

Done! The app is fully functional.

## What You Get

### Out of the Box
- ✓ Full chat interface
- ✓ Conversation history in sidebar
- ✓ Source citations with excerpts
- ✓ Message copying
- ✓ Automatic data persistence
- ✓ Professional design
- ✓ Mobile responsive
- ✓ Error handling

### No Additional Setup Required
- No database
- No authentication
- No build steps
- No configuration needed
- No external APIs (except Lyzr)

## Key Commands

```bash
npm run dev      # Start development server on port 3333
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Check code quality
```

## File Locations

### Main Application
- `/app/page.tsx` - Main chat app (253 lines, complete)
- `/app/api/agent/route.ts` - API handler (pre-configured)

### Components
- `/src/components/ChatInterface.tsx` - Chat messages area
- `/src/components/Header.tsx` - Top bar with New Chat button
- `/src/components/Sidebar.tsx` - Conversation history
- `/src/components/InputArea.tsx` - Message input
- `/src/components/MessageBubble.tsx` - Individual messages
- `/src/components/SourceCard.tsx` - Document sources
- `/src/components/WelcomeScreen.tsx` - Initial screen

### Types
- `/src/types/index.ts` - TypeScript interfaces

## How to Use

### Send a Message
1. Type in the input field at bottom
2. Press Enter or click Send button
3. Message appears in chat
4. Agent responds with answer
5. Sources appear below response

### View Conversation History
1. Look in left sidebar
2. Click any conversation to open it
3. Hover over a conversation and click trash to delete

### Start New Conversation
1. Click "New Chat" button in header
2. Or just send a message when no chat is active

### Copy a Response
1. Hover over agent message
2. Click copy icon
3. Text copied to clipboard

### View Sources
1. Look for "View Sources" button under agent message
2. Click to expand source list
3. Each source shows document name, page, and excerpt

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Enter | Send message |
| Shift+Enter | New line in message |

## Color Guide

| Color | Use |
|-------|-----|
| Deep Blue (#1a365d) | Header, buttons |
| Light Blue (#dbeafe) | Your messages |
| White | Agent messages |
| Light Gray (#f3f4f6) | Sidebar background |

## Data

### Where Data Goes
- Conversations: Browser localStorage (local only)
- Messages: Stored with conversation
- Sources: Extracted from agent response
- No data sent to external servers (except Lyzr agent)

### Clear Data
Delete all conversations through app, or:
```javascript
// In browser console
localStorage.removeItem('knowledge_search_conversations')
```

## Troubleshooting

### App won't start
```bash
# Check Node version (needs 16+)
node --version

# Reinstall dependencies
rm -rf node_modules
npm install

# Clear Next.js cache
rm -rf .next
npm run dev
```

### No response from agent
- Check API key: `echo $LYZR_API_KEY`
- Check browser console for errors (F12)
- Check network tab for failed requests
- Try a simpler question

### Slow responses
- Normal for complex questions
- Check internet connection
- Try shorter, more specific questions

### Messages not saving
- Check browser localStorage is enabled
- Try using a different browser
- Clear cache: Settings → Privacy → Clear browsing data

## Customization

### Change Agent
Edit `/app/page.tsx` line 28:
```typescript
const AGENT_ID = 'your-agent-id-here'
```

### Change Storage Key
Edit `/app/page.tsx` line 29:
```typescript
const STORAGE_KEY = 'your-key-here'
```

### Change Colors
Edit `/app/globals.css` or use Tailwind classes in components.

## What's Included

### Frontend
- Next.js 15+ App Router
- React 18+ with Hooks
- TypeScript for type safety
- Tailwind CSS for styling
- React Icons for UI icons

### Backend
- Next.js API routes
- Server-side API key handling
- Robust JSON parsing
- Error handling and logging

### Features
- Chat interface with real-time messages
- Conversation persistence
- Source citation display
- Responsive mobile design
- Automatic data saving
- Error handling and recovery

## Next Steps

1. **Try the App**
   - Send a test message
   - View the response
   - Check the sources

2. **Explore Features**
   - Create multiple conversations
   - Use example questions
   - Try complex queries
   - View different source types

3. **Customize (Optional)**
   - Change colors in globals.css
   - Modify prompt in agent
   - Add new features as needed

## Documentation

For more information:
- `KNOWLEDGE_SEARCH_README.md` - Full feature documentation
- `SETUP_GUIDE.md` - Detailed user guide and troubleshooting
- `IMPLEMENTATION_SUMMARY.md` - Technical implementation details

## Support

If you need help:
1. Check the documentation files
2. Look at browser console (F12) for errors
3. Check network requests (F12 → Network)
4. Review component code for implementation details
5. Check types file for available interfaces

## Production Deployment

When ready to deploy:

1. **Build the app**
   ```bash
   npm run build
   ```

2. **Set environment variables** in production:
   ```
   LYZR_API_KEY=your_key_here
   ```

3. **Start server**
   ```bash
   npm start
   ```

4. **Deploy to hosting** (Vercel, Netlify, etc.)

## License

This application is part of the Lyzr Agent platform.

---

**Ready to chat?** Run `npm run dev` and start asking questions!
