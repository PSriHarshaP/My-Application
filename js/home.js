
document.addEventListener("DOMContentLoaded", function () {

    // Get the saved username, if available
    const username =
        localStorage.getItem("username") ||
        localStorage.getItem("userName") ||
        "";

    // Find the Home page heading
    const heroHeading = document.querySelector(".hero h1");

    // Display a personalized welcome
    if (heroHeading && username.trim() !== "") {
        heroHeading.innerHTML =
            `Welcome, ${username.trim()}!<br>Discover Andhra Pradesh`;
    }

    console.log("MyTour Home page loaded successfully.");

});
