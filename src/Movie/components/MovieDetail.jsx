import "../../css/MovieDetail.css";
import { FavoriteButton } from "./FavoriteButton";

export function MovieDetail({ movie }) {
    return (
        <div className="movie-detail">
            <div className="movie-detail-header">
                <div className="movie-detail-poster">
                    <img 
                        src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} 
                        alt={movie.title} 
                    />
                    <FavoriteButton movie={movie} />
                </div>
                <div className="movie-detail-info">
                    <h1>{movie.title}</h1>
                    <div className="movie-meta">
                        <span className="release-date">{movie.release_date?.split("-")[0]}</span>
                        <span className="rating">⭐ {movie.vote_average?.toFixed(1)}/10</span>
                    </div>
                    <p className="overview">{movie.overview}</p>
                    <div className="additional-info">
                        <div className="info-item">
                            <label>Ngôn ngữ:</label>
                            <span>{movie.original_language?.toUpperCase()}</span>
                        </div>
                        <div className="info-item">
                            <label>Lượt đánh giá:</label>
                            <span>{movie.vote_count}</span>
                        </div>
                        <div className="info-item">
                            <label>Độ phổ biến:</label>
                            <span>{movie.popularity?.toFixed(0)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}