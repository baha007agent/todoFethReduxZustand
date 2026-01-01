import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "./postsSlice";
import todoReduxReducer from "./todoRuduxSlice";

export const store = configureStore({
  reducer: {
    posts: postsReducer,
    todo: todoReduxReducer
  }
})