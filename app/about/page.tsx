export default function About() {
  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      <h1 className="text-2xl font-semibold mb-4">About Todo App</h1>
      <p className="mb-4 text-white/80">
        Welcome to the Todo App! This application is built with modern web
        technologies including <strong>Next.js</strong>, <strong>React</strong>,{" "}
        <strong>React Hook Form</strong>, <strong>Zod</strong>,{" "}
        <strong>shadcn/ui</strong> for styling, and{" "}
        <strong>local storage </strong>
        to persist your todos.
      </p>
      <p className="mb-4 text-white/80">
        With this app, you can easily <strong>add</strong>,{" "}
        <strong>edit</strong>, <strong>delete</strong>, and{" "}
        <strong>mark your todos as done</strong>. It’s designed to be simple,
        fast, and intuitive so you can manage your tasks efficiently.
      </p>
      <p className=" text-white/80">
        Whether you want to track personal tasks, work items, or daily goals,
        this Todo App provides a clean and interactive interface to keep you
        organized.
      </p>
    </main>
  );
}
