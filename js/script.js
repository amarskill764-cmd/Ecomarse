document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent the default form submission

            // You can add form validation here if needed

            alert('Thank you for your submission! We will get back to you soon.');

            // Optionally, clear the form fields after submission
            contactForm.reset();
        });
    }

    // Function to display current date and time
    // function displayCurrentDateTime() {
    //     const dateTimeElement = document.getElementById('current-datetime');
    //     if (dateTimeElement) {
    //         const now = new Date();
    //         const options = {
    //             year: 'numeric', 
    //             month: 'short', 
    //             day: 'numeric', 
    //             hour: '2-digit', 
    //             minute: '2-digit', 
    //             second: '2-digit',
    //             hour12: true 
    //         };
    //         dateTimeElement.textContent = now.toLocaleDateString('en-US', options);
    //     }
    // }

    // // Call the function when the DOM is loaded
    // displayCurrentDateTime();

    // // Optionally, update the time every second
    // setInterval(displayCurrentDateTime, 1000);
// });






function updateDateTime() {
        const now = new Date();
        document.getElementById("time").textContent =
            now.toLocaleString();
    }
    setInterval(updateDateTime, 1000);
    updateDateTime();

});