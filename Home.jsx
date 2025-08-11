import React from "react";
import { Link } from "react-router-dom";
import "./Home.css"; // ✅ this line is important

function Home() {
  return (
    <div className="home-page">
      <div className="home-content">
        <h1>WELCOME TO GRAP MY SHOW!🎬</h1>
        <p>Book your favorite movie seat now and enjoy a hassle-free experience!🎬🍿🪑</p>
        <Link to="/movies">
          <button className="book-now-button">Book Now</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
