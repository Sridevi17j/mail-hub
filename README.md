# Mail Hub

A unified web application to manage multiple Gmail accounts and access Gmail, Google Drive, and Google Sheets all in one place.

## Features

- **Multiple Gmail Account Management**: Connect and manage multiple Gmail accounts
- **Unified Dashboard**: See all your accounts in one place with personalized greeting
- **Google Services Integration**:
  - Gmail: Read and manage emails
  - Drive: Access your files
  - Sheets: View and edit spreadsheets
- **Secure OAuth Authentication**: Industry-standard OAuth 2.0 for secure authentication
- **Beautiful UI**: Modern, responsive design with dark mode support

## Tech Stack

- **Frontend**: Next.js 14 (React), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Prisma ORM
- **Authentication**: Google OAuth 2.0
- **APIs**: Gmail API, Google Drive API, Google Sheets API

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB running locally (or MongoDB Atlas account)
- A Google Cloud Platform account
- npm or yarn

### 1. MongoDB Setup

**Option A: Local MongoDB (you already have this!)**
```bash
# Make sure MongoDB is running
mongosh

# Create database (optional, Prisma will create it automatically)
use mailhub
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Replace `<password>` with your password
5. Add `/mailhub` at the end of the connection string

### 2. Google Cloud Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - Gmail API
   - Google Drive API
   - Google Sheets API
4. Go to "Credentials" and create OAuth 2.0 credentials:
   - Application type: Web application
   - Authorized redirect URIs: `http://localhost:3000/api/auth/google/callback`
5. Copy the Client ID and Client Secret

### 3. Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env and add:
# - Your Google OAuth credentials (GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET)
# - Your MongoDB connection string (DATABASE_URL)
#   Example: mongodb://localhost:27017/mailhub
# - NextAuth secret (NEXTAUTH_SECRET)

# Generate Prisma Client
npx prisma generate

# Push schema to MongoDB (no migrations needed with MongoDB!)
npx prisma db push

# Run the development server
npm run dev
```

### 4. Generate NextAuth Secret

```bash
# Generate a random secret for NEXTAUTH_SECRET
openssl rand -base64 32
```

Add this to your `.env` file as `NEXTAUTH_SECRET`.

## Usage

1. Open [http://localhost:3000](http://localhost:3000) in your browser
2. Click "Connect with Google" on the landing page
3. Authorize the application to access your Google account
4. You'll be redirected to the dashboard
5. Click "Add Another Account" to connect more Gmail accounts
6. Click on any account card to access Gmail, Drive, or Sheets for that account

## Project Structure

```
Mail Hub/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   └── google/        # OAuth routes
│   │   └── accounts/          # Account management API
│   ├── dashboard/             # Dashboard page
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Landing page
│   └── globals.css            # Global styles
├── components/
│   └── AccountCard.tsx        # Account card component
├── lib/
│   ├── prisma.ts              # Prisma client
│   └── types.ts               # TypeScript types
├── prisma/
│   └── schema.prisma          # Database schema
└── public/                    # Static assets
```

## Database Schema

- **User**: Stores user information
- **GoogleAccount**: Stores connected Gmail accounts with OAuth tokens
- **EmailCache**: Caches email data for faster loading (future feature)

## Security

- All OAuth tokens are stored securely in the database
- Access tokens are never exposed to the client
- Tokens are refreshed automatically when expired
- Data is encrypted in transit and at rest

## Roadmap

- [ ] Implement Gmail inbox view
- [ ] Add email search and filtering
- [ ] Implement Google Drive file browser
- [ ] Add Google Sheets viewer/editor
- [ ] Add email composition and sending
- [ ] Add unread email count badges
- [ ] Implement email notifications
- [ ] Add dark mode toggle
- [ ] Add account switching without page reload
- [ ] Add email caching for offline access

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Push schema changes to MongoDB (after editing schema.prisma)
npx prisma db push

# Open Prisma Studio (database GUI)
npx prisma studio
```

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

MIT
