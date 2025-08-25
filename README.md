# Docker Compose Builder

A visual drag-and-drop tool for creating Docker Compose configurations with real-time Mermaid diagrams and YAML generation.

## Features

- **Visual Interface**: Drag and drop technology blocks to build your Docker Compose architecture
- **Real-time Diagrams**: Automatic Mermaid diagram generation showing service dependencies
- **Live YAML Generation**: See your Docker Compose file update in real-time
- **Download Support**: Export both Mermaid diagrams (as Markdown) and Docker Compose YAML files
- **Pre-configured Services**: Popular tech stack services with sensible defaults
- **Clean UI**: Built with Ant Design for a polished user experience

## Technology Stack

### Included Services
- **Databases**: PostgreSQL, MySQL, MongoDB, etc.
- **Cache**: Redis, memcached, etc.
- **Web Servers**: Nginx, Apache, etc.
- **Runtimes**: NodeJS, Python, etc.
- **Message Queues**: RabbitMQ, Apache Kafka, etc.
- **Monitoring**: Elasticsearch, Grafana, etc.
- **Supporting Services**: Zookeeper, etc.

### Built With
- React 18 + TypeScript
- Vite for fast development
- Ant Design for UI components
- @dnd-kit for drag-and-drop functionality
- Mermaid for diagram visualization
- js-yaml for YAML generation

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone git@github.com:madeWlove/docker-compose-builder.git
cd docker-compose-builder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Add Services**: Drag technology blocks from the top toolbar to the diagram panel
2. **View Architecture**: See the real-time Mermaid diagram showing your service relationships
3. **Check Configuration**: Review the generated Docker Compose YAML in the right panel
4. **Download Files**: Use the download buttons to save your diagram and compose file
5. **Manage Services**: Remove individual services or clear all with the action buttons

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Project Structure

```
src/
├── components/          # React components
│   ├── TechStackToolbar.tsx
│   ├── DiagramPanel.tsx
│   ├── YamlPanel.tsx
│   └── FAQ.tsx
├── hooks/              # Custom React hooks
│   └── useDockerComposer.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   ├── techStack.ts
│   └── dockerCompose.ts
└── App.tsx             # Main application component
```

## Configuration

The application comes with pre-configured services that include:
- Default ports and environment variables
- Recommended volumes and restart policies
- Common dependency patterns

You can customize these configurations by editing the files in the `src/utils/` directory.

## Security Note

⚠️ **Important**: The generated configurations include default passwords and settings suitable for development only. Always review and customize the configuration for production use, including:
- Changing default passwords
- Adding proper security measures
- Configuring resource limits
- Setting up health checks

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## FAQ

For frequently asked questions and troubleshooting, check the FAQ section in the application or visit the [Docker Compose documentation](https://docs.docker.com/compose/)
