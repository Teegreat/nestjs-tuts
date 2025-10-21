# NESTJS Crash Course

## Creating a New Project

```bash
nest new project-name
# or, to work in the current directory
nest new ./
```

## Starting the Server

```bash
npm run start:dev
```

## Creating a Module

```bash
nest g module users
```

## Creating a Controller

```bash
nest g controller users
```

## Creating a Service

```bash
nest g service users
```

## Prisma commands

Useful Prisma CLI commands for local development. Run these from the project root. The examples below are Bash-ready (copy/paste as-is).

```bash
# Install the Prisma CLI (dev) and the Prisma Client (runtime)
npm install prisma --save-dev
npm install @prisma/client
```

```bash
# Initialize Prisma (creates prisma/schema.prisma and .env)
npx prisma init
```

```bash
# Generate the Prisma Client after updating your schema
npx prisma generate
```

```bash
# Create and apply a new migration during development
npx prisma migrate dev --name descriptive_name
```

```bash
# Push schema changes to the database without generating migrations (useful for prototyping)
npx prisma db push
```

```bash
# Reset the database (destructive) - use only in development
npx prisma migrate reset --force
```

```bash
# Run the seed script defined in package.json or prisma/seed.(ts|js)
npx prisma db seed
```

```bash
# Introspect an existing database and update schema.prisma
npx prisma db pull
```

```bash
# Open Prisma Studio (web UI to view and edit data)
npx prisma studio
```

```bash
# Format your Prisma schema file
npx prisma format
```

Notes:

- If you use yarn or pnpm, replace the npm commands with the equivalent (for example `yarn add -D prisma`).
- Add npm scripts in `package.json` for convenience, e.g.:

```json
"scripts": {
	"prisma:generate": "prisma generate",
	"prisma:migrate": "prisma migrate dev",
	"prisma:studio": "prisma studio"
}
```
