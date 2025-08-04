# ADmyBRAND Insights - Analytics Dashboard

A modern, visually stunning analytics dashboard for digital marketing agencies with advanced data visualization and user-centric design.

## Features

### 🎨 **Beautiful UI & UX**
- **Glassmorphism Design**: Modern glass-effect interface with customizable transparency
- **Blue & Pink Theme**: Stunning gradient color scheme optimized for data visualization
- **Dark/Light Mode**: Full theme switching with system preference detection
- **Responsive Design**: Mobile-first approach that works on all devices

### 📊 **Advanced Analytics**
- **Real-time Metrics**: Live revenue, user, and conversion tracking
- **Interactive Charts**: Recharts-powered visualizations with hover effects
- **Custom Dashboards**: Personalized dashboard layouts and widgets
- **Performance Insights**: Comprehensive marketing performance analytics

### 🚀 **Powerful Features**
- **Data Management**: Export data in CSV, PDF, and Excel formats
- **Team Collaboration**: Real-time comments, discussions, and member management
- **Global Search**: Find any metric, chart, or insight instantly
- **Theme Customization**: Personalize colors, effects, and accessibility settings

### 🔧 **Technical Excellence**
- **React 18**: Latest React with TypeScript for type safety
- **Vite**: Lightning-fast development and optimized production builds
- **shadcn/ui**: Beautiful, accessible component library
- **TanStack Query**: Advanced server state management and caching
- **Drizzle ORM**: Type-safe database operations

## Tech Stack

**Frontend:**
- React 18 + TypeScript
- Vite build system
- shadcn/ui components
- Tailwind CSS
- TanStack Query
- Wouter (routing)
- Recharts (data visualization)

**Backend:**
- Express.js
- TypeScript
- Drizzle ORM
- PostgreSQL
- Session management

**Deployment:**
- Vercel-ready configuration
- Optimized build pipeline
- CDN-friendly static assets

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database

### Installation
1. Clone the repository
```bash
git clone <repository-url>
cd admybrand-insights
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
# Configure your database and API keys
```

4. Start development server
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

### Deployment to Vercel

1. Connect your repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy with the included `vercel.json` configuration

The build process is optimized for Vercel with:
- Static frontend hosting
- Serverless API functions
- Edge-optimized distribution

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Route pages
│   │   ├── hooks/         # Custom React hooks
│   │   └── lib/          # Utilities and configurations
├── server/                # Backend Express API
├── shared/               # Shared types and schemas
├── api/                 # Vercel serverless functions
└── vercel.json         # Deployment configuration
```

## Key Features

### Data Management
- **Export Hub**: Export analytics data in multiple formats
- **Custom Filters**: Filter data by date range, metrics, and segments
- **Automated Reports**: Schedule regular performance reports (coming soon)

### Team Collaboration
- **Real-time Discussion**: Comment and discuss insights with team members
- **Member Management**: Invite and manage team access levels
- **Activity Feed**: Track team actions and changes

### User Experience
- **Theme Customization**: Personalize the interface with multiple color themes
- **Accessibility**: Full keyboard navigation and screen reader support
- **Performance**: Optimized for fast loading and smooth interactions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please visit our support page or contact our team.