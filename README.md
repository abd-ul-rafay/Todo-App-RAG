# Todo App

A **Todo App** built with **Next.js**, integrated with **Supabase** for backend services and **Drizzle ORM** for database management.
It allows users to add, edit, delete, filter, and mark todos as done, with authentication and persistent cloud data.
State and data management use **React Query** for server state and **Jotai** for lightweight client state.
The UI is built using **shadcn/ui** and **Tailwind CSS**, and form handling is implemented using **React Hook Form** and **Yup** for validation.

## Features

- User authentication via Supabase
- Persistent todos stored in Supabase database
- Add, edit, delete, and filter todos
- Mark todos as completed or not
- Global server state with React Query for todos CRUD
- Client state with Jotai for UI filtering
- Profile page for viewing and updating user info

## Tech Stack

- Next.js (App Router)
- Supabase (Auth and Database)
- Drizzle ORM
- React Query (server state)
- Jotai (client state)
- React Hook Form + Yup
- Tailwind CSS
- shadcn/ui
- TypeScript

## Installation and Setup

```bash
# Clone the repository
git clone https://github.com/abdulrafay-mergestack/todo-app-next.git

# Navigate into the project directory
cd todo-app

# Install dependencies
npm install
```

### 1. Set environment variables

Create a `.env` file and add your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
SUPABASE_SECRET_KEY=<your-supabase-secret-key>
SUPABASE_DATABASE_URL=<your-supabase-database-url>
```

### 2. Run database migrations (Drizzle)

```bash
npm run db:push
```

### 3. Start the development server

```bash
npm run dev
```

Open your browser and go to **[http://localhost:3000](http://localhost:3000)**
