import FormRadio from "./FormRadio";

function MovieList({ movies, selectedMovie, onSelect }) {
  return (
    <div className="flex flex-col gap-3 caret-transparent">
      <label>เลือกหนังที่คุณชอบ</label>
      {movies.map((movie) => (
        <FormRadio
          key={movie.title}
          value={movie.title}
          title={movie.title}
          year={movie.year}
          director={movie.director}
          checked={selectedMovie === movie.title}
          onChange={onSelect}
        />
      ))}
    </div>
  );
}

export default MovieList;
