# Football Scout - Ethiopian Football Analytics Platform

A comprehensive football analytics platform designed to track, analyze, and promote Ethiopian football talent with professional analytics, scouting reports, and player comparison tools.

## Features

- **Player Analytics**: Track player performance, stats, and market value
- **Scouting Reports**: Generate detailed player evaluations and assessments
- **Comparison Tools**: Compare players across different metrics
- **Dashboard Views**: Role-based dashboards for different user types
- **Media Integration**: Player highlights and video content
- **Real-time Updates**: Live match data and performance tracking

## User Roles

- **Admin**: System administration and user management
- **Analytics**: Data analysis and reporting
- **Scouting**: Player evaluation and scouting reports
- **Player**: Personal dashboard and career tracking
- **Manager**: Team management and player oversight
- **Agent**: Player representation and market analysis
- **Media**: Content creation and reporting

## Git Agent

This project includes an intelligent Git Agent that monitors commits and provides contextual feedback based on the changes made.

### Starting the Git Agent

```bash
# Start the agent in background mode
npm run git-agent

# Start the interactive CLI
npm run git-agent-cli
```

### Git Agent Features

- **Commit Analysis**: Analyzes commit messages and file changes
- **Intelligent Responses**: Provides contextual feedback based on:
  - Commit type (feature, bugfix, refactor, etc.)
  - File changes (player data, UI, analytics, etc.)
  - Risk assessment
  - Impact analysis
- **Statistics Tracking**: Monitors repository activity and trends
- **Personalized Feedback**: Tailored responses based on project context

### Agent Response Types

- 🎉 **Celebration**: For positive changes and new features
- 📊 **Analysis**: For general improvements and updates
- 💡 **Suggestion**: For helpful recommendations
- ⚠️ **Warning**: For potentially risky changes

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Start the Git Agent: `npm run git-agent`

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **UI Components**: Radix UI, Tailwind CSS
- **Charts**: Recharts
- **Authentication**: Custom auth system
- **Git Integration**: Custom Git Agent with commit analysis

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── dashboard/         # Role-based dashboards
│   ├── players/           # Player pages
│   └── ...
├── components/            # Reusable components
│   └── ui/               # UI component library
├── lib/                  # Utility libraries
│   ├── git-agent.ts      # Git Agent implementation
│   ├── git-agent-utils.ts # Git analysis utilities
│   └── mock-data.ts      # Sample data
├── scripts/              # Utility scripts
│   ├── start-git-agent.js # Agent startup script
│   └── git-agent-cli.js   # Interactive CLI
└── public/               # Static assets
```

## Contributing

1. Make your changes
2. Commit with descriptive messages
3. The Git Agent will automatically analyze your commit
4. Push to your branch
5. Create a pull request

## License

This project is part of the Ethiopian Football Analytics Platform initiative.
