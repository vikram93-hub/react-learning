# Stop-Watch

A simple stopwatch built with React and Vite. It displays elapsed time in
hours, minutes, seconds, and hundredths of a second.

## Features

- Start the stopwatch
- Stop and resume from the current time
- Reset to `00:00:00.00`
- Accurate elapsed-time calculation using `Date.now()`

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Install and Run

```bash
npm install
npm run dev
```

Open the local URL shown by Vite in your browser.

## Available Commands

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run Oxlint
```

## Project Structure

```text
src/
├── App.jsx         # Root application component
├── Stopwatch.jsx   # Stopwatch logic and controls
├── index.css       # Stopwatch styling
└── main.jsx        # React entry point
```
