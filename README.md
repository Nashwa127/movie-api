# 🎬 Movie Collection API

## 📌 About the Collection

This movie collection features a curated mix of classic films from the 80s and 90s along with modern hits from the 2000s and 2010s. It includes a variety of genres such as Drama, Sci-Fi, Action, Comedy, and Crime. The goal was to build a well-rounded list that demonstrates classic storytelling, modern filmmaking, and diversity in genre.

---

## 📌 Project Description

The **Movie Collection Display API** is a Node.js + Express backend paired with a simple HTML/CSS/JavaScript frontend.
It provides three API endpoints to browse movies, view classics, and summarize genres.
A front-end webpage uses the Fetch API to request data dynamically and display it on the screen.

**Technologies Used**

* Node.js
* Express.js
* HTML
* CSS
* JavaScript

---

## 🎭 Genres Available

The collection includes the following genres:

* Drama
* Sci-Fi
* Action
* Comedy
* Crime

---

## 📁 Project Structure

```
movie-collection-api/
├─ public/
│  ├─ index.html
│  ├─ style.css
│  └─ app.js
├─ server.js
├─ package.json
├─ .gitignore
└─ README.md
```

---

## 🧪 API Documentation

### 1️⃣ GET /movies

**Method:** GET
**Description:** Returns a list of all movies.

**Sample Response**

```json
[
  {
    "id": 1,
    "title": "The Shawshank Redemption",
    "genre": "Drama",
    "releaseYear": 1994,
    "isClassic": true,
    "director": "Frank Darabont"
  }
]
```

---

### 2️⃣ GET /movies/classics

**Method:** GET
**Description:** Returns only classic movies (movies released before 2000).

**Sample Response**

```json
[
  {
    "id": 1,
    "title": "The Shawshank Redemption",
    "genre": "Drama",
    "releaseYear": 1994,
    "isClassic": true,
    "director": "Frank Darabont"
  }
]
```

---

### 3️⃣ GET /movies/genres

**Method:** GET
**Description:** Returns a list of all unique genres along with the number of movies in each.

**Sample Response**

```json
{
  "genres": [
    { "name": "Drama", "movieCount": 1 },
    { "name": "Sci-Fi", "movieCount": 2 }
  ]
}
```

---

## 🛠 Installation & Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-GITHUB-USERNAME/movie-collection-api.git
cd movie-collection-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
node server.js
```

### 4. Access the project

* Frontend (Home Page): **[http://localhost:3000/](http://localhost:3000/)**
* All Movies: **[http://localhost:3000/movies](http://localhost:3000/movies)**
* Classic Movies: **[http://localhost:3000/movies/classics](http://localhost:3000/movies/classics)**
* Genres: **[http://localhost:3000/movies/genres](http://localhost:3000/movies/genres)**

---

## 🌟 Features

* ✔ Fully functional Express API with 3 endpoints
* ✔ Frontend webpage using JavaScript Fetch API
* ✔ Dynamic DOM updates for displaying movie data
* ✔ Classic movie badge for better visual recognition
* ✔ In-memory storage (no database required)
* ✔ Clean and organized project structure
* ✔ Includes error handling for fetch requests

---

## 🔗 GitHub Repository Link

👉 [https://github.com/Nashwa127/movie-api.git]

---

## 👤 Author

**Nashwa**
---
