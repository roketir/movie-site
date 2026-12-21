import "./MovieCard.css";
import { useState } from "react";

function MovieCard({ title, year, duration, genre, rating, poster, available }) {
  const [liked, setLiked] = useState(false);
  const [userRating, setUserRating] = useState(0);

  function handleLike() {
    setLiked(!liked);
    console.log("liked:", liked);
  }

  function handleStarClick(star) {
    setUserRating(prev => (prev === star ? 0 : star));
  }

  return (
    <article className="movie-card">
      <div className="movie-card__poster">
        <img src={poster} alt={title} />
        {available && <span className="movie-card__badge">זמין לצפייה</span>}
      </div>
      <button className="movie-card__like" onClick={handleLike}>
        {liked ? "♥" : "♡"}
      </button>
      <div className="movie-card__body">
        <h3 className="movie-card__title">{title}</h3>
        <p className="movie-card__meta">
          {year} · {duration} דק׳
        </p>
        <div className="movie-card__footer">
          <span className="movie-card__genre">{genre}</span>
          <span className="movie-card__rating">★ {rating}</span>
        </div>
        <div className="movie-card__my-rating">
          <span>הדירוג שלי:</span>
          <div className="movie-card__stars" role="group" aria-label="הדירוג שלי">
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                type="button"
                className={
                  star <= userRating
                    ? "movie-card__star movie-card__star--active"
                    : "movie-card__star"
                }
                onClick={() => handleStarClick(star)}
                aria-label={`דרג ${star} מתוך 5`}
              >
                {star <= userRating ? "★" : "☆"}
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
