import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import themeReducer from "./slices/themeSlice";

export const store = configureStore({
    reducer : {
        auth : authReducer,
        theme : themeReducer
    }
})