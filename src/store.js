import { configureStore } from "@reduxjs/toolkit";
import todos from "./slice"

export const store = configureStore({
    reducer:{
        "todos":todos
    }
})