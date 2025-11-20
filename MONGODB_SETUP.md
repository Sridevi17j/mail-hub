# MongoDB Setup Guide

## Quick Start (Local MongoDB)

Since you already have MongoDB running locally, here's what you need to do:

### 1. Verify MongoDB is Running

```bash
# Check if MongoDB is running
mongosh

# You should see MongoDB shell
# Exit with: exit
```

### 2. Update Your .env File

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` and set:
```env
DATABASE_URL="mongodb://localhost:27017/mailhub"
```

### 3. Initialize Database with Prisma

```bash
# Generate Prisma Client (creates TypeScript types)
npx prisma generate

# Push schema to MongoDB (creates collections)
npx prisma db push
```

That's it! Prisma will automatically:
- Create the `mailhub` database if it doesn't exist
- Create collections: `User`, `GoogleAccount`, `EmailCache`
- Create indexes as defined in schema

## MongoDB with Prisma vs Migrations

**Important Difference:**

- **SQL databases** (PostgreSQL, MySQL): Use `prisma migrate dev` (creates migration files)
- **MongoDB**: Use `prisma db push` (no migration files needed)

### When You Change the Schema:

```bash
# 1. Edit prisma/schema.prisma
# 2. Push changes to MongoDB
npx prisma db push

# 3. Regenerate Prisma Client
npx prisma generate
```

## View Your Data

```bash
# Option 1: MongoDB Shell
mongosh
use mailhub
db.GoogleAccount.find().pretty()

# Option 2: Prisma Studio (Visual GUI)
npx prisma studio
# Opens at http://localhost:5555
```

## Connection String Formats

**Local MongoDB:**
```
mongodb://localhost:27017/mailhub
```

**Local MongoDB with auth:**
```
mongodb://username:password@localhost:27017/mailhub
```

**MongoDB Atlas (Cloud):**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/mailhub
```

## Troubleshooting

### Error: "Can't connect to MongoDB"
```bash
# Check if MongoDB is running
mongosh

# If not running, start it:
# Linux/Mac:
sudo systemctl start mongod

# Or (depending on installation):
brew services start mongodb-community
```

### Error: "Authentication failed"
Make sure your connection string matches your MongoDB setup:
```env
# No auth (local development)
DATABASE_URL="mongodb://localhost:27017/mailhub"

# With auth
DATABASE_URL="mongodb://username:password@localhost:27017/mailhub"
```

### Check MongoDB Status
```bash
# Linux
sudo systemctl status mongod

# Mac (Homebrew)
brew services list
```

## Production: MongoDB Atlas

If you want to deploy to production:

1. Create free MongoDB Atlas account: https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `DATABASE_URL` in production environment
5. Whitelist your production server's IP

---

**Need help?** Check Prisma MongoDB docs: https://www.prisma.io/docs/concepts/database-connectors/mongodb
