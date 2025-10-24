# Todo App

A **Todo App** built with **Next.js**, integrated with **Supabase** for backend services and **Drizzle ORM** for database management.  
It allows users to add, edit, delete, and mark todos as done, with authentication and persistent cloud data.  
The UI is built using **shadcn/ui** and **Tailwind CSS**, and form handling is implemented using **React Hook Form** and **Zod** for validation.

## Features

* User authentication (sign up, sign in, sign out) via Supabase
* Persistent todos stored in Supabase database (no more localStorage)
* Add, edit, and delete todos
* Mark todos as done or undone
* Profile page showing user info
* Form validation with Zod and React Hook Form
* Styled using Tailwind CSS and shadcn/ui
* Built with the Next.js App Router

## Concepts Covered

This project demonstrates key **Next.js App Router** and **Supabase integration** concepts:

* Supabase client setup and authentication management
* Server and Client Components (`"use client"`)
* Dynamic routes (`/todos/[id]`, `/todos/[id]/edit`)
* State management and data fetching using custom hooks (`useSupabaseTodos`)
* Database modeling and migrations with Drizzle ORM
* Component reusability (`TodoForm` for both create and edit)
* UI composition using shadcn/ui components

## Tech Stack

* Next.js (App Router)
* Supabase (Auth + Database)
* Drizzle ORM
* React Hook Form + Zod
* Tailwind CSS
* shadcn/ui
* TypeScript

## Installation & Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/todo-app.git

# Navigate into the project directory
cd todo-app

# Install dependencies
npm install
````

### 1. Set up environment variables
Create a `.env.local` file in the root directory and add your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
DATABASE_URL=<your-supabase-database-url>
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
