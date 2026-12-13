// Week 7: My TV/Movie Journal (we build this together)

const searchBox = document.getElementById("search-box");
const searchButton = document.getElementById("search-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const favoritesList = document.getElementById("my-list");
const clearButton = document.getElementById("clear-btn");

let myList = [];


// Step 1: search and show the names
//   - Make an async function called searchShows.
async function searchShows(url) {
    //- Inside it: make url with searchBox.value on the end of
    const url = `https://api.tvmaze.com/search/shows?q=${searchBox.value}`;
    //- Fetch url into response, then response.json() into data.
    const response = await fetch(url);
    const data = await response.json();
    // Set results.textContent to "".
    results.textContent = "";
    //forEach over data: make an li called row with the text item.show.name.
    data.forEach(function(item) {
        const row = document.createElement("li");
        row.className = "list-group-item list-group-item-action";
        row.textContent = item.person.name;
        //When row is clicked, call addFavorite(item.show.name). 
        row.addEventListener("click", function() {
            addFavorite(item.show.name);
        });
        //Add row to results.
        results.appendChild(row);
    });
}   //- After the function: searchButton calls searchShows on click.
    searchButton.addEventListener("click", searchShows());


// Step 2: click a name to add it to favorites, and save it
    //Make a function called addFavorite that takes name.
function addFavorite(name) {
    //Push name into favorites.
    myList.push(name);
    //Save favorites in localStorage as "favorites" (use JSON.stringify).
    localStorage.setItem("favorites", JSON.stringify(my-list));
    //Call showFavorites().
    showFavorites();
}

// Step 3: show the favorites list
//Make a function called showFavorites.
function showFavorites() {
    //Set favoritesList.textContent to "".
    favoritesList.textContent = ""; //without this every show appears 2x
    //forEach over favorites: make an li called row with the text name.
    favorites.forEach(createElement(function (name) {
        const row = document.createElement("li");
        row.className = "list-group-item";
        row.textContent = name;
        //Add row to favoritesList.
        favoritesList.appendChild(row);
    })
}

// Step 4: load saved favorites when the page opens (not inside a function)
//- Get "favorites" from localStorage into a variable called saved.
const saved = localStorage.getItem("my-list");
// If saved has something, JSON.parse it into favorites.
if (saved) {
    myList = JSON.parse(saved);
} 
// Call showFavorites().
showFavorites();