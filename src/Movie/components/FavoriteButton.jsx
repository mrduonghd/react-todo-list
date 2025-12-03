// import { useMovieContext } from "../contexts/MovieContext";

// export function FavoriteButton({ movie }) {
//   const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
//   const favorite = isFavorite(movie.id);

//   function onFavoriteClick(e) {
//     e.preventDefault();
//     if (favorite) {
//       removeFromFavorites(movie.id);
//     } else {
//       addToFavorites(movie);
//     }
//   }

//   return (
//     <button
//       className={`favorite-btn ${favorite ? "active" : ""}`}
//       onClick={onFavoriteClick}
//     >
//       ♥
//     </button>
//   );
// }

import { useDispatch, useSelector } from "react-redux";
import {
  addToFavorites,
  removeFromFavorites,
  selectIsFavorite,
} from "../movieSlice";

export function FavoriteButton({ movie }) {
  const dispatch = useDispatch();
  const isFavorite = useSelector((state) => selectIsFavorite(state, movie.id));

  function onFavoriteClick(e) {
    e.preventDefault();
    if (isFavorite) {
      dispatch(removeFromFavorites(movie.id));
    } else {
      dispatch(addToFavorites(movie));
    }
  }

  return (
    <button
      className={`favorite-btn ${isFavorite ? "active" : ""}`}
      onClick={onFavoriteClick}
    >
      ♥
    </button>
  );
}
