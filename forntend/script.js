// API Endpoints
const SHOWS_URL = 'https://api.tvmaze.com/shows';
const SEARCH_URL = 'https://api.tvmaze.com/search/shows?q=';

// --- 1. HOME PAGE LOGIC ---

// Fetch and display the first 24 "Trending" shows
async function loadMovies() {
    const grid = document.getElementById('movieGrid');
    if (!grid) return; // Exit if not on the Home page

    try {
        const response = await fetch(SHOWS_URL);
        const data = await response.json();
        // Show first 24 items
        displayMovies(data.slice(0, 24)); 
    } catch (err) {
        console.error("Failed to load initial movies:", err);
    }
}

// Search for movies based on user input
async function searchMovies() {
    const queryInput = document.getElementById('searchInput');
    const grid = document.getElementById('movieGrid');
    
    if (!queryInput || !grid) return;
    const query = queryInput.value.trim();

    if (query === "") {
        loadMovies(); // If search is empty, go back to trending
        return;
    }

    grid.innerHTML = "<p style='padding:20px'>Searching Netflix Library...</p>";

    try {
        const response = await fetch(SEARCH_URL + encodeURIComponent(query));
        const results = await response.json();
        
        // TVMaze search returns an array of objects like: { score: 1, show: {...} }
        // We map it to just get the 'show' objects
        const formattedMovies = results.map(item => item.show);
        
        if (formattedMovies.length === 0) {
            grid.innerHTML = `<p style='padding:20px'>No results found for "${query}"</p>`;
        } else {
            displayMovies(formattedMovies);
        }
    } catch (err) {
        grid.innerHTML = "<p>Error performing search. Please check your connection.</p>";
    }
}

// Helper function to build the HTML for the movie grid
function displayMovies(movies) {
    const grid = document.getElementById('movieGrid');
    grid.innerHTML = movies.map(movie => `
        <div class="movie-card" onclick="location.href='movie.html?id=${movie.id}'">
            <img src="${movie.image ? movie.image.medium : 'https://via.placeholder.com/210x295/333/fff?text=No+Image'}" alt="${movie.name}">
            <p>${movie.name}</p>
        </div>
    `).join('');
}


// --- 2. MOVIE DETAIL PAGE LOGIC ---

async function loadMovieDetails() {
    const videoPlayer = document.getElementById('videoPlayer');
    if (!videoPlayer) return; // Exit if not on the Movie detail page

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) return;

    try {
        const response = await fetch(`https://api.tvmaze.com/shows/${id}`);
        const movie = await response.json();

        // Update Text Content
        document.getElementById('movieTitle').innerText = movie.name;
        document.getElementById('movieDesc').innerHTML = movie.summary;

        // FIX: Use a working Netflix Trailer as the default video
        // (TVMaze doesn't provide video links, so we use this official Netflix Promo)
        videoPlayer.src = "https://www.youtube.com/embed/Yp9H-9Y08K0"; 

        // Add Logic for the YouTube Search Button
        const ytBtn = document.getElementById('youtubeSearchBtn');
        if(ytBtn) {
            ytBtn.onclick = () => {
                window.open(`https://www.youtube.com/results?search_query=${movie.name}+official+trailer`, '_blank');
            };
        }
    } catch (err) {
        console.error("Error loading movie details:", err);
        document.body.innerHTML = "<h1 style='color:white; padding:50px;'>Show not found.</h1>";
    }
}


// --- 3. INITIALIZATION ---

window.onload = () => {
    // Run page-specific logic
    loadMovies();       
    loadMovieDetails(); 

    // Setup Search Event Listeners
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');

    if(searchBtn) {
        searchBtn.addEventListener('click', searchMovies);
    }

    if(searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchMovies();
            }
        });
    }
};