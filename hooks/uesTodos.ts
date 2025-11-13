import Todo from "@/types/todo";
import { useAuth } from "@/context/AuthContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const useTodos = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const userId = user?.id;

  const todosQuery = useQuery<Todo[]>({
    queryKey: ["todos", userId],
    queryFn: async () => {
      if (!userId) return [];

      const res = await fetch(`/api/todos?createdBy=${userId}`);
      const { data } = await res.json();
      return data as Todo[];
    },
    enabled: !!userId,
    staleTime: 1000 * 30,
    gcTime: 1000 * 60 * 5,
  });

  const addTodo = useMutation({
    mutationFn: async (newTodo: Partial<Todo>) => {
      if (!userId) throw new Error("User not logged in");

      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newTodo, createdBy: userId }),
      });
      const { data } = await res.json();
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos", userId] });
    },
  });

  const editTodo = useMutation({
    mutationFn: async (updatedTodo: Partial<Todo>) => {
      if (!userId) throw new Error("User not logged in");

      await fetch(`/api/todos/${updatedTodo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...updatedTodo, updatedBy: userId }),
      });
      return updatedTodo;
    },
    // for optimistic update
    onMutate: async (updatedTodo) => {
      await queryClient.cancelQueries({ queryKey: ["todos", userId] });
      const previousTodos = queryClient.getQueryData<Todo[]>(["todos", userId]);

      queryClient.setQueryData<Todo[]>(["todos", userId], (old) =>
        old?.map((todo) =>
          todo.id === updatedTodo.id ? { ...todo, ...updatedTodo } : todo
        )
      );

      return { previousTodos };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos", userId] });
    },
  });

  const deleteTodo = useMutation({
    mutationFn: async (id: string) => {
      if (!userId) throw new Error("User not logged in");

      await fetch(`/api/todos/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, deletedBy: userId }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos", userId] });
    },
  });

  return { todosQuery, addTodo, editTodo, deleteTodo };
};

export default useTodos;
