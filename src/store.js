import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "./Movie/movieSlice";

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
  },
});

