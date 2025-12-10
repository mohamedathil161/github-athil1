// Get elements
let popupOverlay = document.querySelector(".popup-overlay");
let popupBox = document.querySelector(".popup-box");
let addPopupButton = document.getElementById("add-popup-button");
let cancelPopup = document.getElementById("cancel-popup");
let addBookButton = document.getElementById("add-book");
let container = document.querySelector(".container");

// Show popup
addPopupButton.addEventListener("click", function () {
    popupOverlay.style.display = "block";
    popupBox.style.display = "block";
});

// Hide popup
cancelPopup.addEventListener("click", function () {
    popupOverlay.style.display = "none";
    popupBox.style.display = "none";
});

// Add book
addBookButton.addEventListener("click", function () {
    let title = document.getElementById("book-title-input").value;
    let author = document.getElementById("book-author-input").value;
    let description = document.getElementById("book-description-input").value;

    if (title.trim() === "" || author.trim() === "" || description.trim() === "") {
        alert("Please fill all fields");
        return;
    }

    // Create new book card
    let bookDiv = document.createElement("div");
    bookDiv.classList.add("book-container");
    bookDiv.innerHTML = `
        <h2>${title}</h2>
        <h5>${author}</h5>
        <p>${description}</p>
        <button class="delete-btn">Delete</button>
    `;

    // Append to container
    container.appendChild(bookDiv);

    // Add delete functionality
    bookDiv.querySelector(".delete-btn").addEventListener("click", function () {
        bookDiv.remove();
    });

    // Hide popup after adding
    popupOverlay.style.display = "none";
    popupBox.style.display = "none";

    // Clear inputs
    document.getElementById("book-title-input").value = "";
    document.getElementById("book-author-input").value = "";
    document.getElementById("book-description-input").value = "";
});