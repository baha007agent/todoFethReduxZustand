import { createSlice } from "@reduxjs/toolkit";

export const todoReduxSlice = createSlice({
  name: "todo",
  initialState: {
    list: []
  },
  reducers: {
    addTodo: (state, action) => {
      state.list.push(action.payload)
    }
  }
})

export const { addTodo } = todoReduxSlice.actions
export default todoReduxSlice.reducer