# SenBot - N8N Webhook Automation Platform

A modern, dark-themed frontend dashboard for managing N8N webhook automations. Built with Next.js 16, TypeScript, Tailwind CSS, and shadcn/ui components.

## Features

- 🌙 **Dark Theme**: Complete dark mode design with modern aesthetics
- 🎨 **Modern UI**: Built with shadcn/ui components for maximum compatibility
- 📱 **Responsive Design**: Fully responsive across all device sizes
- ⚡ **Fast Performance**: Optimized with Next.js 16 and Turbopack
- 🎭 **Animations**: Smooth animations with Framer Motion
- 🎯 **3D Integration**: Interactive Spline 3D scenes in hero section
- 🔧 **N8N Ready**: Designed for N8N webhook automation workflows

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **3D Graphics**: Spline
- **Icons**: Lucide React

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
├── app/
│   ├── dashboard/          # Dashboard page
│   ├── globals.css         # Global styles with dark theme
│   ├── layout.tsx          # Root layout with dark theme
│   └── page.tsx           # Landing page
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── navbar.tsx         # Navigation component
│   ├── hero.tsx           # Hero section with Spline
│   ├── features.tsx       # Features showcase
│   ├── dashboard.tsx      # Dashboard interface
│   └── footer.tsx         # Footer component
└── lib/
    └── utils.ts           # Utility functions
```

## Pages

- **Landing Page** (`/`): Hero section with Spline 3D scene, features showcase
- **Dashboard** (`/dashboard`): Workflow management interface with analytics

## Components

### Navbar
- Responsive navigation with mobile menu
- User dropdown with avatar
- Notification bell with indicator
- Smooth animations

### Hero Section
- Interactive Spline 3D scene
- Gradient text effects
- Call-to-action buttons
- Statistics display
- Floating animations

### Features Section
- Grid layout with feature cards
- Hover animations
- Gradient icons
- Call-to-action section

### Dashboard
- Real-time statistics cards
- Workflow management interface
- Activity feed
- Quick actions panel
- Status indicators

## Customization

### Colors
The project uses a dark theme with customizable CSS variables in `app/globals.css`. Key colors:
- Primary: Blue to Purple gradient
- Background: Dark neutral tones
- Accent: Various gradient combinations

### Spline Integration
Replace the Spline scene URL in `components/hero.tsx`:
```typescript
<Spline scene="YOUR_SPLINE_SCENE_URL" />
```

### N8N Webhook Integration
The dashboard is designed to work with N8N webhooks. You can:
1. Add webhook endpoints in the dashboard
2. Monitor workflow executions
3. View real-time analytics
4. Manage automation triggers

## Development

### Adding New Components
```bash
npx shadcn@latest add [component-name]
```

### Building for Production
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## License

MIT License - feel free to use this project for your own N8N automation dashboard.
