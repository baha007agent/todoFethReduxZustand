import { create } from "zustand"

export const usePostsStore = create((set) => ({
  posts: [],
  loading: false,
  errror: null,

  fethPostsZus: async () => {
    set({ loading: true, errror: null })

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users")
      const data = await res.json()
      set({ posts: data, loading: true })
    } catch (error) {
      set({ loading: true, errror: "Error" })
    }
  }
}))