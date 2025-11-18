const output = document.getElementById('output');
const btnAll = document.getElementById('btnAll');
const btnClassics = document.getElementById('btnClassics');
const btnGenres = document.getElementById('btnGenres');

function showError(err) {
  output.innerHTML = `<div class="movie"><div class="left"><strong>Error:</strong> ${err}</div></div>`;
}

async function fetchAndShow(url, type) {
  try {
    output.innerHTML = '<div class="small">Loading...</div>';
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Server returned ${res.status}`);
    const data = await res.json();

    if (type === 'movies') renderMovies(data);
    else if (type === 'genres') renderGenres(data);
  } catch (err) {
    showError(err.message);
  }
}

function renderMovies(movies) {
  if (!Array.isArray(movies) || movies.length === 0) {
    output.innerHTML = '<div class="small">No movies found.</div>';
    return;
  }
  output.innerHTML = '';
  movies.forEach(m => {
    const div = document.createElement('div');
    div.className = 'movie';
    div.innerHTML = `
      <div class="left">
        <div><strong>${m.title}</strong> <span class="small">(${m.releaseYear})</span>
        ${m.isClassic ? '<span class="badge">Classic</span>' : ''}</div>
        <div class="small">${m.genre} — Directed by ${m.director}</div>
      </div>
      <div class="small">ID: ${m.id}</div>
    `;
    output.appendChild(div);
  });
}

function renderGenres(data) {
  const genres = data && data.genres ? data.genres : [];
  if (genres.length === 0) {
    output.innerHTML = '<div class="small">No genres found.</div>';
    return;
  }
  output.innerHTML = '';
  genres.forEach(g => {
    const div = document.createElement('div');
    div.className = 'genre-row';
    div.innerHTML = `<div><strong>${g.name}</strong></div><div class="small">${g.movieCount} movie(s)</div>`;
    output.appendChild(div);
  });
}

// event listeners
btnAll.addEventListener('click', () => fetchAndShow('/movies', 'movies'));
btnClassics.addEventListener('click', () => fetchAndShow('/movies/classics', 'movies'));
btnGenres.addEventListener('click', () => fetchAndShow('/movies/genres', 'genres'));

// Optionally auto-load all movies on page load
fetchAndShow('/movies', 'movies');
