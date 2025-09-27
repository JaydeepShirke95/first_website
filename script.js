// Get all the elements from the HTML that we need to interact with
let menu = document.querySelector('#menu-bars');
let navbar = document.querySelector('.navbar');
let searchIcon = document.querySelector('#search-icon');
let searchForm = document.querySelector('#search-form');
let closeIcon = document.querySelector('#close');

// When the menu icon (hamburger) is clicked...
menu.onclick = () => {
    // This swaps the menu icon for an 'X' (fa-times)
    menu.classList.toggle('fa-times');
    // This shows or hides the navigation links
    navbar.classList.toggle('active');
    // Ensure the search form is closed when the menu is opened
    searchForm.classList.remove('active'); 
}

// When the search icon is clicked...
searchIcon.onclick = () => {
    // This shows or hides the search form overlay
    searchForm.classList.toggle('active');
    // Ensure the menu is closed when the search is opened
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
}

// When the 'close' icon inside the search form is clicked...
closeIcon.onclick = () => {
    // This hides the search form overlay
    searchForm.classList.remove('active');
}

// When the user scrolls the page...
window.onscroll = () => {
    // This closes any open menus for a better user experience
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
    searchForm.classList.remove('active');
}