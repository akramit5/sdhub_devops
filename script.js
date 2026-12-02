
// Display current year in footer

const footer = document.querySelector("footer");

footer.innerHTML = `
    <p>© ${new Date().getFullYear()}
    Shaik Akram | DevOps Portfolio</p>
`;

// Smooth navigation

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function() {

        console.log("Navigating to:", this.getAttribute("href"));

    });

});
