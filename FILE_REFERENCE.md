# File Reference Guide

Quick reference for all files in the Knowledge Search Chat application.

## Application Entry Point

### /app/page.tsx (253 lines)
**Main application file - the heart of the app**

What it does:
- Main React component that runs the entire chat application
- Manages all state (conversations, messages, loading, errors)
- Handles API calls to the Knowledge Search Agent
- Persists conversations to browser storage
- Routes between components and handles events

When to edit:
- Change agent ID (line 28)
- Change storage key name (line 29)
- Modify API endpoint behavior
- Add new features that need state

Key functions:
- `handleSendMessage()` - Main chat function
- `createNewConversation()` - Start new chat
- `handleSelectConversation()` - Switch chats
- `handleDeleteConversation()` - Remove chat

Never delete this file!

---

## UI Components

All components are in `/src/components/` and are reusable.

### ChatInterface.tsx (~80 lines)
**The main chat message area**

Shows:
- All messages in a thread
- Welcome screen if no messages
- Typing indicator while waiting
- Error messages if something goes wrong

Props needed:
- `messages` - Array of messages to display
- `onSendMessage` - Function when user sends message
- `isLoading` - Is agent currently responding?
- `error` - Error message to show

When to customize:
- Change message layout
- Modify styling
- Change animation speed
- Adjust colors

### Header.tsx (~40 lines)
**The top bar with logo and buttons**

Shows:
- App logo and title ("Knowledge Search")
- "New Chat" button
- Settings icon (placeholder for future)

Props needed:
- `onNewChat` - Function when New Chat clicked
- `onSettings` - Function when Settings clicked (optional)

When to customize:
- Change app name
- Add more buttons
- Change colors
- Modify logo

### Sidebar.tsx (~85 lines)
**The left panel showing conversation history**

Shows:
- List of all conversations
- Which conversation is selected
- Delete button on hover
- When each conversation was last used
- Empty state if no conversations

Props needed:
- `conversations` - Array of all conversations
- `activeConversationId` - Currently selected ID
- `onSelectConversation` - Function when clicking conversation
- `onDeleteConversation` - Function when clicking delete

When to customize:
- Change sidebar width
- Add search/filter
- Modify conversation display
- Change colors

### MessageBubble.tsx (~85 lines)
**Individual message display**

Shows:
- User message (light blue, right side)
- Assistant message (white, left side)
- Copy button for responses
- "View Sources" button for responses
- Source cards when expanded

Props needed:
- `message` - A single ChatMessage to display

When to customize:
- Change message styling
- Modify colors
- Add new message types
- Add more buttons

### SourceCard.tsx (~35 lines)
**Document source display**

Shows:
- Document icon
- Document name
- Page number (if available)
- Excerpt of text (if available)

Props needed:
- `source` - A ChatSource object with document info

When to customize:
- Change document icon
- Modify styling
- Add more fields
- Change layout

### InputArea.tsx (~75 lines)
**Message input field at bottom**

Shows:
- Text area that grows as you type
- Send button
- Helper text about keyboard shortcuts
- Disabled state when input is empty

Props needed:
- `onSend` - Function when message is sent
- `isLoading` - Is agent currently responding?
- `disabled` - Should input be disabled? (optional)

When to customize:
- Change button text
- Add input validation
- Add file upload
- Change styling

### WelcomeScreen.tsx (~40 lines)
**Initial screen when chat is empty**

Shows:
- Welcome message
- 4 example questions
- Clickable example buttons

Props needed:
- `onExampleClick` - Function when example is clicked

When to customize:
- Change welcome message
- Modify example questions
- Add more examples
- Change styling

---

## Type Definitions

### /src/types/index.ts (Updated)
**All TypeScript interfaces for type safety**

What it contains:
- `ChatMessage` - Structure of a single message
- `ChatSource` - Structure of a document reference
- `ChatConversation` - Structure of a conversation
- `ChatAgentResponse` - Structure of API response
- `ChatState` - Structure of app state

When to edit:
- Adding new fields to messages
- Adding new response types
- Adding new data structures
- Improving type definitions

Never delete this file - it's critical for type safety!

---

## Configuration Files

### /app/layout.tsx (Updated)
**Root layout for the entire app**

What it does:
- Sets up HTML structure
- Imports global CSS
- Configures page metadata
- Sets up providers

When to edit:
- Change page title
- Change meta description
- Add new providers
- Add fonts or styles

Pre-configured and should not need changes.

### /app/globals.css (Pre-configured)
**Global styles using Tailwind CSS**

What it contains:
- Tailwind CSS initialization
- CSS variables for colors
- Global font settings
- Dark mode definitions

When to edit:
- Change color variables
- Modify spacing scale
- Change fonts
- Add custom utilities

---

## API Routes

### /app/api/agent/route.ts (Pre-configured)
**The backend API handler**

What it does:
- Receives messages from frontend
- Calls Lyzr Agent API
- Parses the response
- Returns formatted response

Key information:
- Uses LYZR_API_KEY from environment
- Handles multiple response formats
- Includes robust error handling
- Manages sessions

You don't need to edit this file - it's pre-configured!

---

## Documentation Files

### QUICK_START.md (1-2 min read)
**Fast start guide**

Contains:
- 30-second setup
- Key commands
- Basic usage
- Common issues

Read this first!

### KNOWLEDGE_SEARCH_README.md (5 min read)
**Complete feature documentation**

Contains:
- All features explained
- Project structure
- Component descriptions
- Color scheme
- API details
- Performance notes

Read this for comprehensive overview.

### SETUP_GUIDE.md (10 min read)
**Detailed user and setup guide**

Contains:
- Step-by-step setup
- Usage guide
- All features explained
- Troubleshooting
- Keyboard shortcuts
- FAQs

Read this if you need help!

### IMPLEMENTATION_SUMMARY.md (15 min read)
**Technical implementation details**

Contains:
- Files created/modified
- Technology stack
- Feature implementation
- Design system specs
- Testing checklist
- Deployment info

Read this for technical details.

### COMPONENT_STRUCTURE.md (10 min read)
**Component architecture and data flow**

Contains:
- Component hierarchy
- Data flow diagrams
- Props definitions
- Type definitions
- Lifecycle information
- Performance notes

Read this to understand how components work together.

### DELIVERABLES.md (10 min read)
**Complete project inventory**

Contains:
- All files listed
- Feature checklist
- Testing checklist
- Browser compatibility
- Deployment checklist

Read this for project status.

### FILE_REFERENCE.md (This file)
**Quick reference for each file**

Contains:
- What each file does
- When to edit it
- What it contains
- Key information

Use this to find what you're looking for!

---

## Quick File Locations

### To change the chat logic:
Edit `/app/page.tsx`

### To change how messages look:
Edit `/src/components/MessageBubble.tsx`

### To change the sidebar:
Edit `/src/components/Sidebar.tsx`

### To change input field:
Edit `/src/components/InputArea.tsx`

### To change colors:
Edit `/app/globals.css` (CSS variables) or component files (Tailwind classes)

### To change API behavior:
Edit `/app/api/agent/route.ts` (or ask - usually not needed)

### To understand the system:
Read `/IMPLEMENTATION_SUMMARY.md`

### To get started quickly:
Read `/QUICK_START.md`

### To troubleshoot an issue:
Read `/SETUP_GUIDE.md`

---

## File Organization Chart

```
/app                          Application code
├── page.tsx                  Main chat app
├── layout.tsx               Root layout
├── globals.css              Styles
└── /api
    └── /agent
        └── route.ts         API handler (pre-configured)

/src                         Source code
├── /components              React components
│   ├── ChatInterface.tsx    Chat area
│   ├── Header.tsx           Top bar
│   ├── Sidebar.tsx          Left panel
│   ├── MessageBubble.tsx    Individual messages
│   ├── SourceCard.tsx       Document references
│   ├── InputArea.tsx        Message input
│   └── WelcomeScreen.tsx    Initial screen
├── /types
│   └── index.ts             TypeScript definitions
├── /lib                     Utilities (pre-configured)
└── /hooks                   Custom hooks (pre-configured)

/                            Project root
├── package.json             Dependencies
├── tsconfig.json            TypeScript config
├── tailwind.config.js       Tailwind config
├── QUICK_START.md           Quick reference
├── KNOWLEDGE_SEARCH_README.md   Feature docs
├── SETUP_GUIDE.md           Setup instructions
├── IMPLEMENTATION_SUMMARY.md    Technical overview
├── COMPONENT_STRUCTURE.md   Architecture guide
├── DELIVERABLES.md          Project status
└── FILE_REFERENCE.md        This file
```

---

## What Each File Type Does

### .tsx Files
**React components with TypeScript**
- User interface elements
- Interactive features
- State management

### .ts Files
**TypeScript without React**
- Type definitions
- API handlers
- Utilities

### .css Files
**Styling**
- Tailwind CSS
- Global styles
- Theme variables

### .json Files
**Configuration**
- Dependencies (package.json)
- TypeScript rules (tsconfig.json)
- Tailwind config (tailwind.config.js)

### .md Files
**Documentation**
- README files
- Setup guides
- Reference documents

---

## Editing Guidelines

### Safe to Edit
- Component files (ChatInterface.tsx, Header.tsx, etc.)
- Type definitions (types/index.ts)
- Global styles (globals.css)
- Component-specific styles in .tsx files

### Careful to Edit
- page.tsx (main app logic)
- layout.tsx (affects all pages)
- API route (can break integration)

### Don't Edit Without Reason
- package.json (unless installing dependencies)
- tsconfig.json (project configuration)
- tailwind.config.js (Tailwind setup)
- build files (auto-generated)

---

## Finding What You Need

**Q: How do I change how messages look?**
A: Edit `/src/components/MessageBubble.tsx`

**Q: How do I add a new button?**
A: Edit the appropriate component (Header.tsx, MessageBubble.tsx, etc.)

**Q: How do I change colors?**
A: Edit `/app/globals.css` for global colors, or Tailwind classes in components

**Q: How do I change what agent is used?**
A: Edit line 28 in `/app/page.tsx`

**Q: How do I understand the architecture?**
A: Read `/COMPONENT_STRUCTURE.md`

**Q: How do I fix an error?**
A: Check `/SETUP_GUIDE.md` for troubleshooting

**Q: How do I deploy the app?**
A: Read the Deployment section in `/IMPLEMENTATION_SUMMARY.md`

**Q: Where is the API code?**
A: `/app/api/agent/route.ts` (pre-configured, usually don't need to edit)

**Q: How does the chat work?**
A: Main logic in `/app/page.tsx`, handleSendMessage function

**Q: Where are the conversations stored?**
A: Browser localStorage, managed in `/app/page.tsx`

---

## Common Tasks

### Task: Add a new button to the header
1. Edit `/src/components/Header.tsx`
2. Add button JSX
3. Add prop callback from HomePage
4. Handle callback in `/app/page.tsx`

### Task: Change button colors
1. Edit component file
2. Update Tailwind classes
3. Example: `bg-blue-600` to `bg-green-600`

### Task: Change the welcome message
1. Edit `/src/components/WelcomeScreen.tsx`
2. Modify the text content
3. Change example questions if desired

### Task: Modify message styling
1. Edit `/src/components/MessageBubble.tsx`
2. Update className attributes
3. Adjust colors, sizes, spacing as needed

### Task: Add persistence of a new field
1. Add field to type in `/src/types/index.ts`
2. Update state in `/app/page.tsx`
3. Update localStorage save/load logic

### Task: Add new component
1. Create file in `/src/components/`
2. Define TypeScript interface for props
3. Create component
4. Import and use in parent component
5. Add types if needed

---

## Key File Relationships

```
page.tsx (main app)
├── Uses Header.tsx
├── Uses Sidebar.tsx
├── Uses ChatInterface.tsx
│   ├── Uses MessageBubble.tsx
│   │   └── Uses SourceCard.tsx
│   ├── Uses WelcomeScreen.tsx
│   └── Uses InputArea.tsx
└── Calls /api/agent/route.ts

All components use types from /src/types/index.ts
All components styled with /app/globals.css + Tailwind
```

---

## That's It!

You now have a complete reference guide for every file in the project. Use this guide to quickly find what you're looking for and understand where changes need to be made.

**Happy coding!**
