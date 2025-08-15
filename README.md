# Raymond Favors Portfolio

A modern portfolio website built with React, Express.js, and TypeScript.

## Features

- Full-stack application with React frontend and Express.js backend
- TypeScript for type safety
- Tailwind CSS for styling
- Radix UI components
- Stripe integration for payments
- Database integration with Drizzle ORM
- Responsive design

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Radix UI
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL with Drizzle ORM
- **Build Tool**: Vite
- **Deployment**: Docker, Coolify

## Local Development

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy environment variables:
   ```bash
   cp .env.temp .env
   ```
4. Start development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5000`

## Deployment to Coolify

### Prerequisites

- Coolify instance running
- Docker support enabled
- PostgreSQL database (if using database features)

### Step-by-Step Deployment

1. **Create a New Project in Coolify**
   - Log into your Coolify dashboard
   - Click "New Project"
   - Choose "Git Repository" as source

2. **Connect Your Repository**
   - Add your Git repository URL
   - Select the branch you want to deploy (usually `main` or `master`)
   - Set the root directory if needed

3. **Configure Build Settings**
   - **Build Pack**: Docker
   - **Dockerfile Path**: `./Dockerfile` (default)
   - **Build Context**: `.` (root directory)

4. **Environment Variables**
   Set the following environment variables in Coolify:
   ```
   NODE_ENV=production
   PORT=5000
   VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
   ```
   
   Additional variables you may need:
   ```
   DATABASE_URL=your_database_connection_string
   SESSION_SECRET=your_session_secret
   STRIPE_SECRET_KEY=your_stripe_secret_key
   ```

5. **Port Configuration**
   - **Application Port**: 5000
   - **Public Port**: 80 (or 443 for HTTPS)

6. **Domain Configuration**
   - Set your custom domain or use the provided Coolify subdomain
   - Enable SSL/TLS certificate (recommended)

7. **Database Setup (if needed)**
   - Create a PostgreSQL database in Coolify
   - Copy the connection string to your environment variables
   - Run database migrations if needed:
     ```bash
     npm run db:push
     ```

8. **Deploy**
   - Click "Deploy" to start the deployment process
   - Monitor the build logs for any issues
   - Once deployed, your application will be available at your configured domain

### Deployment Commands

The following npm scripts are available for deployment:

- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run db:push` - Push database schema changes

### Health Check

Coolify will automatically perform health checks on port 5000. The application responds to HTTP requests on this port.

### Troubleshooting

**Build Failures:**
- Check that all environment variables are set correctly
- Ensure the Dockerfile is in the root directory
- Verify that the build process completes without errors

**Runtime Issues:**
- Check application logs in Coolify dashboard
- Verify database connection if using database features
- Ensure all required environment variables are set

**Port Issues:**
- The application must run on port 5000 (configured in server/index.ts)
- Coolify will map this to your public port (80/443)

### Scaling

Coolify supports horizontal scaling. You can increase the number of replicas in the deployment settings if needed.

### Updates

To update your deployment:
1. Push changes to your Git repository
2. Coolify will automatically detect changes and redeploy
3. Or manually trigger a deployment from the Coolify dashboard

## Project Structure

```
├── client/                 # React frontend
│   ├── src/               # Source files
│   └── index.html         # HTML template
├── server/                # Express.js backend
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API routes
│   └── vite.ts           # Vite integration
├── shared/               # Shared types and schemas
├── Dockerfile           # Docker configuration
├── package.json         # Dependencies and scripts
└── vite.config.ts       # Vite configuration
```

## License

MIT License