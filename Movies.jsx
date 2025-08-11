import React from "react";
import { useNavigate } from "react-router-dom";
import "./Movies.css"; // Optional: for styling

const movies = [
 
  { title: "GHILLI", image: "/images/m1.jpeg" },
  { title: "3", image: "/images/m2.jpeg" },
  { title: "MASTER", image: "/images/m4.jpeg" },
  { title: "LUCKY BASKAR", image: "/images/m13.jpeg" },
  { title: "PETTA", image: "/images/m5.jpeg" },
  { title: "THALAPATHI", image: "/images/m6.jpeg" },
  { title: "AMARAN", image: "/images/m7.jpeg" },
  { title: "96", image: "/images/m8.jpeg" },
  { title: "QALB", image: "/images/m12.jpeg" },
  { title: "SETHUPATHI", image: "/images/m9.jpeg" },{ title: "LUBBER PANTHU", image: "/images/m10.jpeg" },{ title: "SILLUNU ORU KADHAL", image: "/images/m11.jpeg" },
];

function Movies() {
  const navigate = useNavigate();

 const handleBooking = (title, image) => {
  navigate(`/booking?movie=${encodeURIComponent(title)}&image=${encodeURIComponent(image)}`);
};


  return (
    <div className="movies-container">
      <h2 id="head">AVAILABLE MOVIES</h2>
      <p id="para">Select a movie to continue booking.</p>
      <div className="movies-grid">
        {movies.map((movie, index) => (
          <div key={index} className="movie-card">
            <img src={movie.image} alt={movie.title} className="movie-image" />
            <h3>{movie.title}</h3>
            <button onClick={() => handleBooking(movie.title ,movie.image)}>Book Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;
