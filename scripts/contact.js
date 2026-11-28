// ******************** For customizing alert ********************
const form = document.getElementById("contactForm");
const alertBox = document.getElementById("alertBox");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent default form submission

  // Create FormData object from the form
  const formData = new FormData(form);

  fetch("https://formspree.io/f/mbljbewr", {
    method: "POST",
    body: formData,
    headers: {
      "Accept": "application/json"
    }
  })
  .then(response => response.json()) // Parse response as JSON
  .then(data => {
    if (data.ok) {
      showAlert("Your form has been successfully submitted!", "success");
      form.reset(); // Reset the form after submission
    } else {
      showAlert("There was an issue with the form submission. Please try again.", "error");
    }
  })
  .catch(error => {
    console.error("Error:", error);
    showAlert("There was an issue sending your message. Please try again.", "error");
  });
});


function showAlert(message, type) {
  alertBox.style.display = "block"; // Make the alert visible
  alertBox.textContent = message; // Set the alert message

  // Apply styling based on the alert type
  if (type === "success") {
    alertBox.className = "alert alert-success";
  } else if (type === "error") {
    alertBox.className = "alert alert-error";
  }

  // Automatically hide the alert after 5 seconds
  setTimeout(() => {
    alertBox.style.display = "none";
  }, 5000);
}