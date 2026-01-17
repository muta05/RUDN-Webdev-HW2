import { useQuery } from "@tanstack/react-query"
import { fetchTodos } from "../api/todosApi"
import type { TodoItem } from "../types/TodoItem"

let cachedTodos: TodoItem[] | null = null

export const useTodoData = () => {
  const result = useQuery({
    queryKey: ["todosData"],
    queryFn: async () => {
      if (cachedTodos) {
        return cachedTodos
      }
      const todos = await fetchTodos()
      cachedTodos = todos
      return todos
    }
  })
  return result
}

export const updateTodos = (newTodos: TodoItem[]) => {
  cachedTodos = newTodos
}
