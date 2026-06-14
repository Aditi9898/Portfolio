# Aditi Choudhary - Portfolio

A modern, responsive single-page portfolio built with React, TypeScript, Tailwind CSS, and Redux.

## Features

- **Dark/Light Theme Toggle** - Redux-managed theme switching
- **Smooth Scroll Navigation** - Active section highlighting
- **Animated Skill Bars** - Progressive loading animations
- **Interactive Experience Cards** - Expandable work history
- **Responsive Design** - Mobile-first approach
- **Contact Form** - Ready for backend integration
- **Modern UI/UX** - Clean, professional design inspired by bimlendra.com

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Redux Toolkit
- Lucide React Icons
- React Scroll
- React Intersection Observer

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Project Structure

```
src/
├── components/        # React components
│   ├── Navbar.tsx     # Navigation with theme toggle
│   ├── Hero.tsx       # Hero section with stats
│   ├── Experience.tsx # Work history with expandable cards
│   ├── Projects.tsx   # Project showcase
│   ├── Skills.tsx     # Skills with animated bars
│   ├── Education.tsx  # Education & certifications
│   ├── Contact.tsx    # Contact form & info
│   └── Footer.tsx     # Footer
├── data/
│   └── portfolioData.ts  # All portfolio data
├── store/
│   ├── index.ts       # Redux store configuration
│   └── themeSlice.ts  # Theme state management
├── types/
│   └── index.ts       # TypeScript interfaces
├── App.tsx            # Main app component
├── main.tsx           # Entry point
└── index.css          # Global styles
```

## Customization

All portfolio data is centralized in `src/data/portfolioData.ts`. Simply update the data objects to personalize:

- `personalInfo` - Name, title, contact details
- `stats` - Key metrics/achievements
- `skills` - Technical skills with proficiency levels
- `experiences` - Work history
- `projects` - Project portfolio
- `education` - Academic background
- `certifications` - Professional certifications
- `achievements` - Notable accomplishments

## Deployment

The project is configured for static hosting. Build the project and deploy the `dist` folder to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting provider

## License

MIT License - feel free to use this template for your own portfolio!
