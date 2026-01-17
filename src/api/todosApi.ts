import axios from "axios"
import type { TodoItem } from "../types/TodoItem"

export const fetchTodos = async (): Promise<TodoItem[]> => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/todos")
  const todos = response.data.slice(0, 12).map((item: any) => {
    return {
      todoId: item.id,
      headline: item.title,
      detail: "",
      createdOn: new Date().toISOString(),
      status: item.completed ? 2 : 0
    }
  })
  return todos
}
