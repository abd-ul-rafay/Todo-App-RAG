# Todo App

A simple and elegant **Todo App** built with **Next.js**, using **localStorage** for data persistence.
It allows users to add, edit, delete, and mark todos as done — with smooth UI components powered by **shadcn/ui** and **Tailwind CSS**.
Form handling is implemented using **React Hook Form** and **Zod** for validation.

---

## Features

* Add, edit, and delete todos
* Mark todos as done or undone
* Data persistence using localStorage
* Form validation with Zod and React Hook Form
* Styled using Tailwind CSS and shadcn/ui
* Built with the Next.js App Router

---

## Concepts Covered

This project demonstrates key **Next.js App Router** concepts:

* Server and Client Components (`"use client"`)
* Dynamic routes (`/todos/[id]`, `/todos/[id]/edit`)
* Local state management with a custom hook (`useLocalStorage`)
* Data fetching through utility functions (`getTodoById`)
* Component reusability (`TodoForm` for both create and edit)
* UI composition using shadcn/ui components

---

## Tech Stack

* Next.js (App Router)
* React Hook Form + Zod
* Tailwind CSS
* shadcn/ui
* TypeScript

---

## Installation & Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/todo-app.git

# Navigate into the project directory
cd todo-app

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open your browser and go to **[http://localhost:3000](http://localhost:3000)**

---
