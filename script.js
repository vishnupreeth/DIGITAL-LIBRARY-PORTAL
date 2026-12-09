
// ==========================================
// SET D - DIGITAL LIBRARY PORTAL
// JAVASCRIPT PRACTICAL EXAMINATION 2026/2027
// ==========================================


// ==========================================
// 1. STRING MANIPULATION (TASKS 1-6)
// ==========================================

// TASK 1: Reverse book title
function reverseTitle() {
    let title = document.getElementById("bookTitle").value;

    let reversed = title.split("").reverse().join("");

    document.getElementById("stringResult").innerHTML =
        "Reversed Title: " + reversed;
}


// TASK 2: Extract first, third and last characters
function extractCharacters() {
    let title = document.getElementById("bookTitle").value;

    if (title.length < 3) {
        alert("Please enter a title with at least 3 characters.");
        return;
    }

    let result =
        "First Character: " + title[0] +
        "<br>Third Character: " + title[2] +
        "<br>Last Character: " + title[title.length - 1];

    document.getElementById("stringResult").innerHTML = result;
}


// TASK 3: Find longest word in description
function findLongestWord() {
    let description =
        document.getElementById("bookDescription").value;

    let words = description.match(/\b[\p{L}\p{N}'-]+\b/gu) || [];

    if (words.length === 0) {
        document.getElementById("descriptionResult").textContent =
            "Please enter a description.";
        return;
    }

    let longest = words.reduce((a, b) =>
        b.length > a.length ? b : a
    );

    document.getElementById("descriptionResult").innerHTML =
        "Longest Word: " + longest +
        "<br>Length: " + longest.length + " characters";
}


// TASK 4: Convert book title to lowercase
function lowercaseTitle() {
    let title = document.getElementById("bookTitle").value;

    document.getElementById("stringResult").innerHTML =
        "Lowercase Title: " + title.toLowerCase();
}


// TASK 5: Replace author name in description
function replaceAuthor() {
    let description =
        document.getElementById("bookDescription").value;

    let oldName = document.getElementById("oldAuthor").value;
    let newName = document.getElementById("newAuthor").value;

    if (!oldName) {
        alert("Enter the author name to replace.");
        return;
    }

    let updated = description.replaceAll(oldName, newName);

    document.getElementById("descriptionResult").textContent =
        updated;
}


// TASK 6: Count words and special symbols
function countWordsSymbols() {
    let description =
        document.getElementById("bookDescription").value;

    let words = description.trim()
        ? description.trim().split(/\s+/).length
        : 0;

    let symbols = (description.match(/[^\p{L}\p{N}\s]/gu) || []).length;

    document.getElementById("descriptionResult").innerHTML =
        "Total Words: " + words +
        "<br>Special Symbols: " + symbols;
}


// ==========================================
// 2. ARRAYS AND ARRAY METHODS (TASKS 7-14)
// ==========================================

// Initial array containing six books
let books = [
    "Harry Potter",
    "The Great Gatsby",
    "Atomic Habits",
    "Rich Dad Poor Dad",
    "The Alchemist",
    "Think and Grow Rich"
];


// TASK 7: Display complete list of books
function displayBooks() {
    document.getElementById("arrayResult").innerHTML =
        "<strong>Complete Book Collection:</strong><br>" +
        books.map((book, index) =>
            (index + 1) + ". " + book
        ).join("<br>");
}


// TASK 8: Display fourth book
function showFourthBook() {
    document.getElementById("arrayResult").innerHTML =
        "Fourth Book: " + (books[3] || "No fourth book available");
}


// TASK 9: Accept book titles using popup input
function addBookPrompt() {
    let book = prompt("Enter a book title:");

    if (book !== null && book.trim() !== "") {
        books.push(book.trim());

        document.getElementById("arrayResult").innerHTML =
            "Last Entered Book: " + books[books.length - 1] +
            "<br><br>Complete Collection:<br>" + books.join("<br>");
    }
}


// TASK 10: Find index of selected book
function findBookIndex() {
    let selected = document.getElementById("searchBook").value;

    let index = books.findIndex(book =>
        book.toLowerCase() === selected.trim().toLowerCase()
    );

    document.getElementById("arrayResult").innerHTML =
        index !== -1
            ? "Book Index: " + index + " (Array position " + (index + 1) + ")"
            : "Book not found.";
}


// TASK 11: Convert all book titles to uppercase using map()
function uppercaseBooks() {
    let upperBooks = books.map(book => book.toUpperCase());

    document.getElementById("arrayResult").innerHTML =
        "<strong>Uppercase Book Collection:</strong><br>" +
        upperBooks.join("<br>");
}


// TASK 12: Remove duplicate book titles
function removeDuplicates() {
    books = [...new Set(
        books.map(book => book.trim())
    )];

    displayBooks();

    alert("Duplicate books removed successfully!");
}


// TASK 13: Remove a book using splice()
function removeBook() {
    let position =
        Number(document.getElementById("removePosition").value);

    if (!Number.isInteger(position) || position < 1 || position > books.length) {
        alert("Enter a valid book position.");
        return;
    }

    let removed = books.splice(position - 1, 1);

    document.getElementById("arrayResult").innerHTML =
        "Removed Book: " + removed[0] +
        "<br><br>Remaining Books:<br>" + books.join("<br>");
}


// TASK 14: Insert a newly acquired book using splice()
function insertBook() {
    let newTitle =
        document.getElementById("insertBook").value.trim();

    let position =
        Number(document.getElementById("insertPosition").value);

    if (!newTitle) {
        alert("Enter a book title.");
        return;
    }

    if (!Number.isInteger(position) || position < 1 || position > books.length + 1) {
        alert("Enter a valid insertion position.");
        return;
    }

    books.splice(position - 1, 0, newTitle);

    document.getElementById("arrayResult").innerHTML =
        "New Book Inserted Successfully!<br><br>" +
        books.join("<br>");
}


// ==========================================
// 3. FUNCTIONS AND CALCULATIONS (15-19)
// ==========================================

// TASK 15: Library fine calculator
// Supports addition, subtraction, multiplication and division
function calculateFine() {
    let a = Number(document.getElementById("fineValue1").value);
    let b = Number(document.getElementById("fineValue2").value);

    let operation =
        document.getElementById("fineOperation").value;

    if (
        document.getElementById("fineValue1").value === "" ||
        document.getElementById("fineValue2").value === ""
    ) {
        alert("Enter both amounts.");
        return;
    }

    let result;

    switch (operation) {
        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            if (b === 0) {
                alert("Cannot divide by zero.");
                return;
            }
            result = a / b;
            break;
    }

    document.getElementById("fineResult").innerHTML =
        "Calculated Result: €" + result.toFixed(2);
}


// TASK 16: Calculate borrowing fee
// Library charges €0.50 per borrowing day
function borrowingFee(days) {
    const dailyFee = 0.50;

    return days * dailyFee;
}

function calculateBorrowingFee() {
    let days =
        Number(document.getElementById("borrowingDays").value);

    if (
        document.getElementById("borrowingDays").value === "" ||
        !Number.isInteger(days) ||
        days < 0
    ) {
        alert("Enter a valid non-negative whole number of days.");
        return;
    }

    let fee = borrowingFee(days);

    document.getElementById("borrowingResult").innerHTML =
        "Borrowing Days: " + days +
        "<br>Daily Fee: €0.50" +
        "<br>Total Borrowing Fee: €" + fee.toFixed(2);
}


// TASK 17: Calculate total price of three books
function totalBookPrice(price1, price2, price3) {
    return price1 + price2 + price3;
}

function calculateTotalPrice() {
    let p1 = document.getElementById("price1").value;
    let p2 = document.getElementById("price2").value;
    let p3 = document.getElementById("price3").value;

    if (p1 === "" || p2 === "" || p3 === "") {
        alert("Enter all three book prices.");
        return;
    }

    let prices = [Number(p1), Number(p2), Number(p3)];

    if (prices.some(price => !Number.isFinite(price) || price < 0)) {
        alert("Enter valid non-negative prices.");
        return;
    }

    let total = totalBookPrice(...prices);

    document.getElementById("priceResult").innerHTML =
        "Total Price of Three Books: €" + total.toFixed(2);
}


// TASK 18: Check whether book ID is a palindrome
function isPalindrome(id) {
    let reversed = id.split("").reverse().join("");

    return id === reversed;
}

function checkPalindrome() {
    let id = document.getElementById("bookID").value.trim();

    if (!id) {
        alert("Enter a book ID.");
        return;
    }

    let result = isPalindrome(id);

    document.getElementById("palindromeResult").innerHTML =
        result
            ? "Yes! " + id + " is a Palindrome."
            : "No! " + id + " is not a Palindrome.";
}


// TASK 19: Calculate remaining days before return date
function calculateRemainingDays() {
    let dateValue =
        document.getElementById("returnDate").value;

    if (!dateValue) {
        alert("Please select a return date.");
        return;
    }

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let returnDate = new Date(dateValue + "T00:00:00");

    let difference = returnDate - today;

    let remainingDays =
        Math.ceil(difference / (1000 * 60 * 60 * 24));

    let message;

    if (remainingDays > 0) {
        message = remainingDays + " days remaining.";
    } else if (remainingDays === 0) {
        message = "The book must be returned today.";
    } else {
        message = Math.abs(remainingDays) + " days overdue!";
    }

    document.getElementById("daysResult").textContent = message;
}


// ==========================================
// 4. INPUT AND VALIDATION (TASKS 20-23)
// ==========================================

// TASK 20: Membership number with exactly 8 digits
function validateMembership() {
    let number = prompt("Enter your 8-digit membership number:");

    if (number === null) return;

    if (/^\d{8}$/.test(number)) {
        document.getElementById("membershipResult").innerHTML =
            "Valid Membership Number: " + number;
    } else {
        document.getElementById("membershipResult").innerHTML =
            "Invalid! Membership number must contain exactly 8 digits.";
    }
}


// TASK 21: Accept two popup values and distinguish numbers and strings
function compareInputs() {
    let value1 = prompt("Enter first value:");
    let value2 = prompt("Enter second value:");

    if (value1 === null || value2 === null) return;

    let number1 = value1.trim() !== "" && !isNaN(Number(value1));
    let number2 = value2.trim() !== "" && !isNaN(Number(value2));

    let result;

    if (number1 && number2) {
        result =
            "Both inputs are numeric.<br>" +
            "Addition: " + (Number(value1) + Number(value2)) +
            "<br>Multiplication: " + (Number(value1) * Number(value2));
    } else {
        result =
            "At least one input is a string.<br>" +
            "Combined Text: " + value1 + " " + value2;
    }

    document.getElementById("inputResult").innerHTML = result;
}


// TASK 22: Validate positive integer quantity
function validateQuantity() {
    let quantityValue =
        document.getElementById("quantity").value;

    let quantity = Number(quantityValue);

    if (
        quantityValue !== "" &&
        Number.isInteger(quantity) &&
        quantity > 0
    ) {
        document.getElementById("quantityResult").innerHTML =
            "Valid Quantity: " + quantity;
    } else {
        document.getElementById("quantityResult").innerHTML =
            "Invalid! Enter a positive integer.";
    }
}


// TASK 23: Validate basic email format
function validateEmail() {
    let email =
        document.getElementById("emailCheck").value.trim();

    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    document.getElementById("emailResult").innerHTML =
        pattern.test(email)
            ? "Valid Email Address!"
            : "Invalid Email Address!";
}


// ==========================================
// 5. FORMS AND DATA HANDLING (24-26)
// ==========================================

// TASK 24: Membership form and member storage
let members = [];

const memberForm = document.getElementById("memberForm");

memberForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let member = {
        name: document.getElementById("memberName").value.trim(),
        email: document.getElementById("memberEmail").value.trim(),
        phone: document.getElementById("memberPhone").value.trim(),
        category: document.getElementById("memberCategory").value,
        date: document.getElementById("registrationDate").value
    };

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!member.name || !emailPattern.test(member.email)) {
        alert("Enter a valid name and email address.");
        return;
    }

    members.push(member);

    displayMembers();

    memberForm.reset();

    alert("Member registered successfully!");
});


// TASK 25: Display all registered members in HTML table
function displayMembers() {
    let table = document.getElementById("memberTable");

    table.innerHTML = "";

    members.forEach((member, index) => {
        let row = document.createElement("tr");

        [
            index + 1,
            member.name,
            member.email,
            member.phone,
            member.category,
            member.date
        ].forEach(value => {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        table.appendChild(row);
    });
}


// TASK 26: Reset form and clear displayed members
memberForm.addEventListener("reset", function() {
    members = [];

    document.getElementById("memberTable").innerHTML = "";
});


// ==========================================
// 6. OBJECTS AND BOOK CARDS (TASKS 27-28)
// ==========================================

// TASK 27: Create a book object
const book1 = {
    title: "The Alchemist",
    author: "Paulo Coelho",
    year: 1988,
    category: "Fiction",
    available: true
};

const book2 = {
    title: "Atomic Habits",
    author: "James Clear",
    year: 2018,
    category: "Self Development",
    available: true
};

const book3 = {
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    year: 1997,
    category: "Finance",
    available: false
};


// TASK 28: Store three objects in an array
const libraryBooks = [book1, book2, book3];

function displayBookObjects() {
    let container = document.getElementById("bookCards");

    container.innerHTML = "";

    libraryBooks.forEach((book, index) => {
        let card = document.createElement("div");

        card.className = "book-card";

        card.innerHTML = `
            <h3>${book.title}</h3>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Year:</strong> ${book.year}</p>
            <p><strong>Category:</strong> ${book.category}</p>
            <p class="${book.available ? 'available' : 'unavailable'}">
                ${book.available ? 'Available' : 'Not Available'}
            </p>
            <button onclick="changeCardColor(${index})">
                Change Card Colour
            </button>
        `;

        container.appendChild(card);
    });
}


// TASK 30: Change selected book card background colour
function changeCardColor(index) {
    let cards = document.querySelectorAll(".book-card");

    if (cards[index]) {
        cards[index].style.backgroundColor =
            cards[index].style.backgroundColor === "lightyellow"
                ? "#f8fafc"
                : "lightyellow";
    }
}


// ==========================================
// 7. COUNTDOWN TIMER (TASK 29)
// ==========================================

let remainingSeconds = 60;
let timerInterval = null;


// Display timer in MM:SS format
function updateTimerDisplay() {
    let minutes = Math.floor(remainingSeconds / 60);
    let seconds = remainingSeconds % 60;

    document.getElementById("countdown").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}


// TASK 29: Start countdown
function startTimer() {
    if (timerInterval !== null || remainingSeconds <= 0) {
        return;
    }

    timerInterval = setInterval(function() {
        remainingSeconds--;

        updateTimerDisplay();

        if (remainingSeconds <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;

            alert("Book borrowing time has expired!");
        }

    }, 1000);
}


// Pause countdown
function pauseTimer() {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}


// Reset countdown
function resetTimer() {
    clearInterval(timerInterval);

    timerInterval = null;
    remainingSeconds = 60;

    updateTimerDisplay();
}


// Initialize timer display
updateTimerDisplay();


// ==========================================
// END OF DIGITAL LIBRARY PORTAL
// ALL 30 TASKS IMPLEMENTED
// ==========================================
