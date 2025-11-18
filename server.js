const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// In-memory movie data (at least 6 movies, >=3 genres, mix of classics and recent)
const movies = [
  { id: 1, title: "The Shawshank Redemption", genre: "Drama", releaseYear: 1994, isClassic: true, director: "Frank Darabont" },
  { id: 2, title: "Inception", genre: "Sci-Fi", releaseYear: 2010, isClassic: false, director: "Christopher Nolan" },
  { id: 3, title: "Pulp Fiction", genre: "Crime", releaseYear: 1994, isClassic: true, director: "Quentin Tarantino" },
  { id: 4, title: "Mad Max: Fury Road", genre: "Action", releaseYear: 2015, isClassic: false, director: "George Miller" },
  { id: 5, title: "Back to the Future", genre: "Sci-Fi", releaseYear: 1985, isClassic: true, director: "Robert Zemeckis" },
  { id: 6, title: "The Grand Budapest Hotel", genre: "Comedy", releaseYear: 2014, isClassic: false, director: "Wes Anderson" }
];

// Middleware to serve static frontend files from /public
app.use(express.static(path.join(__dirname, 'public')));

// GET /movies - return all movies
app.get('/movies', (req, res) => {
  res.json(movies);
});

// GET /movies/classics - return only classic movies (isClassic === true)
app.get('/movies/classics', (req, res) => {
  const classics = movies.filter(m => m.isClassic === true);
  res.json(classics);
});

// GET /movies/genres - return unique genres with counts
app.get('/movies/genres', (req, res) => {
  const genreCounts = movies.reduce((acc, m) => {
    acc[m.genre] = (acc[m.genre] || 0) + 1;
    return acc;
  }, {});
  const genres = Object.keys(genreCounts).map(name => ({ name, movieCount: genreCounts[name] }));
  res.json({ genres });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
