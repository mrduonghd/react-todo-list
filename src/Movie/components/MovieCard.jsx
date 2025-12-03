import "../../css/MovieCard.css";
import { useNavigate } from "react-router-dom";
import { FavoriteButton } from "./FavoriteButton";

export function MovieCard({ movie }) {
  const navigate = useNavigate();

  function handleCardClick() {
    navigate(`/movie/${movie.id}`);
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
          alt={movie.title}
        />
        <div className="movie-overlay">
          <FavoriteButton movie={movie} />
        </div>
      </div>
      <div className="movie-info">
        <a href="" onClick={handleCardClick}>
          <h3>{movie.title}</h3>
        </a>
        <p>{movie.release_date?.split("-")[0]}</p>
      </div>
    </div>
  );
}
