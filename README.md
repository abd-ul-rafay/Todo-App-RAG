# Todo App

A Todo App built with **Next.js** and integrated with **Supabase**, allowing users to add, edit, delete, filter, and mark todos as done, query AI about their todos, with authentication and persistent data using **Pinecone** for storing embeddings and performing vector similarity search for RAG based queries.

## Features

- User authentication via Supabase
- Persistent todos stored in Supabase database
- Add, edit, delete, and filter todos
- Mark todos as completed or not
- Global server state with React Query for todos CRUD
- Client state with Jotai for UI filtering
- Profile page for viewing and updating user info
- RAG based Queries using Pinecone and get AI generated responses

## Tech Stack

- Next.js (app router)
- Supabase (auth, DB & functions)
- Drizzle ORM
- React Query (server state)
- Jotai (client state)
- React Hook Form + Yup
- Tailwind CSS
- Shadcn/ui
- TypeScript
- OpenAI API
- Pinecone (vector database & search)

## Installation and Setup

```bash
# Clone the repository
git clone https://github.com/abdulrafay-mergestack/todo-app-next.git

# Navigate into the project directory
cd todo-app-next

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

Add these server side variables to supabase/functions in your local project and to functions/secrets in your Supabase project:

```
OPENAI_API_KEY=<your-openai-api-key>
PINECONE_API_KEY=<your-pinecone-api-key>
```

### 2. Run database migrations (Drizzle)

```bash
npm run db:migrate
```

### 3. Deploy supabase functions

```bash
npm run deploy:function todos_embeddings
npm run deploy:function rag_todos
```

### 4. Start the development server

```bash
npm run dev
```

Open your browser and go to **[http://localhost:3000](http://localhost:3000)**
