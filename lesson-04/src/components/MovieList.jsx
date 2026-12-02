import MovieCard from "./MovieCard.jsx";
import "./MovieList.css";
import { movies } from "../data/movies.js";

function MovieList() {
  return (
    <section>
      <h2>הסרטים שלנו</h2>
      <MovieCard />
      <MovieCard />
    </section>
  );
}

export default MovieList;
