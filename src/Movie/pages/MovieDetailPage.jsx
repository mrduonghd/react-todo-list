import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MovieDetail } from "../components/MovieDetail";
import { getMovieDetails } from "../services/api";
import "../../css/MovieDetailPage.css";

export function MovieDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadMovieDetails = async () => {
            try {
                const details = await getMovieDetails(id);
                setMovie(details);
            } catch (error) {
                console.error("Error loading movie details:", error);
                setError("Failed to load movie details");
            } finally {
                setLoading(false);
            }
        };
        loadMovieDetails();
    }, [id]);

    return (
        <div className="movie-detail-page">
            <button 
                className="back-button" 
                onClick={() => navigate(-1)}
            >
                ← Quay lại
            </button>
            
            {loading && <div className="loading">Đang tải...</div>}
            {error && <div className="error-message">{error}</div>}
            {!loading && !error && movie && <MovieDetail movie={movie} />}
        </div>
    );
}