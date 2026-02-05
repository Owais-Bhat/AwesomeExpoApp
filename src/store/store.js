import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../store/features/toSlice";

export const store = configureStore({
  reducer: {
    todos: todoReducer, // Make sure this key matches
  },
});
