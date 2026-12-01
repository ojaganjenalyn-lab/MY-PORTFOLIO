
// Welcome message
console.log("Welcome to My Personal Portfolio!");

// Display current year in footer
const footer = document.querySelector("footer p");

footer.innerHTML =
    "© " + new Date().getFullYear() +
    " My Personal Portfolio | All Rights Reserved";
