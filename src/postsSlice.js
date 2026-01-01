import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fethPosts = createAsyncThunk(
  "posts/fetch",
  async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts")
    return res.json()
  }

)

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fethPosts.pending, (state) => {
        state.loading = true
      })
      .addCase(fethPosts.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload

      })
      .addCase(fethPosts.rejected, (state) => {
        state.loading = false
        state.error = "Error"
      })
  }
})

export default postsSlice.reducer