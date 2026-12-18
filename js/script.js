
// Display a welcome message in the console
console.log("Welcome to Barnabas Portfolio!");

// Get the contact form
const contactForm = document.getElementById("contactForm");

// Check if the contact form exists on the current page
if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        // Stop the form from refreshing the page
        event.preventDefault();

        // Get the user's information
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        // Display a confirmation message
        document.getElementById("formMessage").textContent =
            "Thank you, " + name + "! Your message has been received.";

        // Clear the form
        contactForm.reset();

    });

}
