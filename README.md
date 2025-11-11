# Todo App

A Todo App built with **Next.js** and integrated with **Supabase**, allowing users to add, edit, delete, filter, and mark todos as done, query AI about their todos, with authentication and persistent data.

## Features

* User authentication via Supabase
* Persistent todos stored in Supabase database
* Add, edit, delete, and filter todos
* Mark todos as completed or not
* Global server state with React Query for todos CRUD
* Client state with Jotai for UI filtering
* Profile page for viewing and updating user info
* RAG Queries where users can ask anything, fetch relevant todos, and get AI-generated responses

## Tech Stack

* Next.js (App Router)
* Supabase (Auth, Database & Functions)
* Drizzle ORM
* React Query (server state)
* Jotai (client state)
* React Hook Form + Yup
* Tailwind CSS
* shadcn/ui
* TypeScript
* OpenAI API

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

Also, create a .env in supabase/functions with these server-side variables:

```
SUPABASE_URL=<your-supabase-url>
SUPABASE_SERVICE_ROLE_KEY=<your-supabase-service-role-key>
SUPABASE_DB_URL=<your-supabase-database-url>
OPENAI_API_KEY=<your-openai-api-key>
```

### 2. Run database migrations (Drizzle)

```bash
npm run db:migrate
```

### 3. Start the development server

```bash
npm run dev
```

Open your browser and go to **[http://localhost:3000](http://localhost:3000)**
