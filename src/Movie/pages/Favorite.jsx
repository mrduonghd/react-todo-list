import "../../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import { MovieCard } from "../components/MovieCard";
import { useSelector } from "react-redux";

export function Favorite() {
  // const { favorites } = useMovieContext();
  const { favorites } = useSelector((state) => state.favorites);

  if (favorites.length > 0) {
    return (
        <div className="favorites">
            <h2>Favorite Movies</h2>
            <div className="movie-grid">
                {favorites.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
  }

  return (
    <div className="favorites-empty">
      
      <h2>No favorite movies yet</h2>
      <p>Start adding some to your favorites</p>
    </div>
  );
}
