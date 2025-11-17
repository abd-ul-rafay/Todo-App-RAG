import { getTodoById } from "@/app/actions/todos";
import NotFound from "@/components/common/NotFound";
import EditHandler from "@/components/todo/EditHandler";

interface IEditTodoProps {
  params: Promise<{ id: string }>;
}

export default async function EditTodo({ params }: IEditTodoProps) {
  const { id } = await params;
  const todo = await getTodoById(id);

  if (!todo) {
    return <NotFound label="Todo" />;
  }

  return (
    <main className="mx-auto mt-8 max-w-2xl px-4">
      {/* Client component for handling route and form */}
      <EditHandler todo={todo} />
    </main>
  );
}
