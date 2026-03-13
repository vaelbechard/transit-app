// JavaScript functionality for the transit app

// Mock data for the transit app
const transitData = [
    { id: 1, name: 'Bus 1', favorite: false },
    { id: 2, name: 'Bus 2', favorite: false },
    { id: 3, name: 'Train A', favorite: false },
];

// Function to render transit options
function renderTransitOptions() {
    const transitList = document.getElementById('transit-list');
    transitList.innerHTML = '';
    transitData.forEach(transit => {
        const item = document.createElement('li');
        item.textContent = transit.name;
        item.dataset.id = transit.id;
        transitList.appendChild(item);
    });
}

// Event listener for search functionality
document.getElementById('search-input').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredData = transitData.filter(item => item.name.toLowerCase().includes(searchTerm));
    renderFilteredOptions(filteredData);
});

// Function to render filtered options
function renderFilteredOptions(filteredData) {
    const transitList = document.getElementById('transit-list');
    transitList.innerHTML = '';
    filteredData.forEach(transit => {
        const item = document.createElement('li');
        item.textContent = transit.name;
        item.dataset.id = transit.id;
        transitList.appendChild(item);
    });
}

// Function to handle favorites
function toggleFavorite(id) {
    const transit = transitData.find(item => item.id === id);
    transit.favorite = !transit.favorite;
    localStorage.setItem('favorites', JSON.stringify(transitData.filter(item => item.favorite)));
}

// Event listener for favorites
document.getElementById('transit-list').addEventListener('click', function(e) {
    if (e.target.tagName === 'LI') {
        toggleFavorite(parseInt(e.target.dataset.id));
        renderTransitOptions();
    }
});

// Dark mode toggle
document.getElementById('dark-mode-toggle').addEventListener('change', function(e) {
    document.body.classList.toggle('dark-mode', e.target.checked);
});

// Function to open modal
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'block';
}

// Function to close modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
}

// Local storage to retrieve favorites on load
window.onload = function() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favorites.forEach(id => {
        const transit = transitData.find(item => item.id === id);
        if (transit) transit.favorite = true;
    });
    renderTransitOptions();
};
