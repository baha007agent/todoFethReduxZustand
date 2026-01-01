import { create } from "zustand";

const useToDoStore = create((set) => ({
  todos: [],

  addTodo: (text) => set((state) => ({
    todos: [...state.todos, text]
  }))
}))

export default useToDoStore