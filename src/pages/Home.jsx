import "../css/Home.css";

const movies = [
  {
    id: 1,
    title: "Batman",
    year: "2022",
    image:
      "https://m.media-amazon.com/images/M/MV5BM2NhZDVkNWItYzA1MC00ZWQ2LTg0NTYtM2E2YjQ5YjNlZTI0XkEyXkFqcGc@._V1_.jpg",
  },
  {
    id: 2,
    title: "Interstellar",
    year: "2014",
    image:
      "https://m.media-amazon.com/images/I/91kFYg4fX3L.jpg",
  },
  {
    id: 3,
    title: "Avengers",
    year: "2019",
    image:
      "https://m.media-amazon.com/images/I/81ExhpBEbHL.jpg",
  },
];

function Home() {
  return (
    <div className="home">
      <div className="movies-grid">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.id}>
            <img src={movie.image} alt={movie.title} />

            <h3>{movie.title}</h3>

            <p>{movie.year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;