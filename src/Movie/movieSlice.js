import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favorites: JSON.parse(localStorage.getItem("favorites") || "[]"),
};

const movieSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addToFavorites: (state, action) => {
      state.favorites.push(action.payload);
      console.log(11111111, state.favorites);
      console.log(22222222, action.payload);
      localStorage.setItem("favorites", JSON.stringify(state.favorites));
    },
    removeFromFavorites: (state, action) => {
      state.favorites = state.favorites.filter(
        (movie) => movie.id !== action.payload
      );
      localStorage.setItem("favorites", JSON.stringify(state.favorites));
    },
  },
});

export const { addToFavorites, removeFromFavorites } = movieSlice.actions;

// Selectors
export const selectFavorites = (state) => state.favorites.favorites;
export const selectIsFavorite = (state, movieId) =>
  state.favorites.favorites.some((movie) => movie.id === movieId);

export default movieSlice.reducer;
