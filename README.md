# Insurge AI Dashboard

A modern, responsive dashboard built with Next.js and React that replicates the Insurge AI interface shown in the provided image.

## Features

- **Conversations Section**: Displays recent conversations with user ID, agent type, date/time, and transcript links
- **Credit Usage Section**: Shows usage statistics for AI, STT (Speech-to-Text), and TTS (Text-to-Speech) services
- **Analytics Section**: Displays key performance indicators like total conversations and slides shown
- **Responsive Design**: Built with Tailwind CSS for a clean, modern interface
- **Interactive Navigation**: Sidebar navigation with active state management

## Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icons
- **React 18**: Latest React features

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    ├── Dashboard.tsx
    ├── Sidebar.tsx
    ├── Conversations.tsx
    ├── CreditUsage.tsx
    └── Analytics.tsx
```

## Components

- **Dashboard**: Main container component that combines all sections
- **Sidebar**: Navigation menu with the Insurge AI logo and menu items
- **Conversations**: Table displaying recent conversations with filtering
- **CreditUsage**: Cards showing usage statistics for different services
- **Analytics**: Performance metrics and key indicators

## Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

## Design Details

The dashboard replicates the exact layout and styling from the provided image:

- Clean white background with subtle borders
- Gray cards for usage and analytics data
- Blue accent colors for interactive elements
- Responsive grid layouts
- Professional typography and spacing

The interface includes all the elements shown in the original image:
- Insurge AI branding in the sidebar
- Navigation menu with 5 sections
- Conversations table with 2 sample entries
- Credit usage cards with exact values
- Analytics cards with performance metrics
