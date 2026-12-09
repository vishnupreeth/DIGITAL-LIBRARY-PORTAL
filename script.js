
// =============================================
// LIBRARYHUB - DIGITAL LIBRARY PORTAL
// SET D - PRACTICAL EXAMINATION 2026/2027
// ALL 30 TASKS
// =============================================


// =============================================
// TASKS 1-6: STRING MANIPULATION
// =============================================

// TASK 1: Reverse book title
function reverseTitle() {
    const title = document.getElementById("bookTitle").value;

    const reversed = title.split("").reverse().join("");

    document.getElementById("stringResult").textContent =
        "Reversed Title: " + reversed;
}


// TASK 2: Extract first, third and last characters
function extractCharacters() {
    const title = document.getElementById("bookTitle").value;

    if (title.length < 3) {
        alert("Enter at least 3 characters.");
        return;
    }

    document.getElementById("stringResult").innerHTML =
        "First Character: " + title[0] +
        "<br>Third Character: " + title[2] +
        "<br>Last Character: " + title[title.length - 1];
}


// TASK 3: Find longest word
function findLongestWord() {
    const description =
        document.getElementById("bookDescription").value;

    const words = description.match(/\b[\p{L}\p{N}'-]+\b/gu) || [];

    if (words.length === 0) {
        alert("Enter a book description.");
        return;
    }

    const longest = words.reduce((a, b) =>
        b.length > a.length ? b : a
    );

    document.getElementById("descriptionResult").innerHTML =
        "Longest Word: " + longest +
        "<br>Characters: " + longest.length;
}


// TASK 4: Convert title into lowercase
function lowercaseTitle() {
    const title = document.getElementById("bookTitle").value;

    document.getElementById("stringResult").textContent =
        "Lowercase Title: " + title.toLowerCase();
}


// TASK 5: Replace author name
function replaceAuthor() {
    const description =
        document.getElementById("bookDescription").value;

    const oldName = document.getElementById("oldAuthor").value;
    const newName = document.getElementById("newAuthor").value;

    if (!oldName) {
        alert("Enter the author name to replace.");
        return;
    }

    const updated = description.replaceAll(oldName, newName);

    document.getElementById("descriptionResult").textContent =
        updated;
}


// TASK 6: Count words and special symbols
function countWordsSymbols() {
    const description =
        document.getElementById("bookDescription").value;

    const words = description.trim()
        ? description.trim().split(/\s+/).length
        : 0;

    const symbols =
        (description.match(/[^\p{L}\p{N}\s]/gu) || []).length;

    document.getElementById("descriptionResult").innerHTML =
        "Total Words: " + words +
        "<br>Special Symbols: " + symbols;
}


// =============================================
// TASKS 7-14: ARRAYS AND ARRAY METHODS
// =============================================

// TASK 7: Create an array containing six books
let books = [
    "Harry Potter",
    "The Great Gatsby",
    "Atomic Habits",
    "Rich Dad Poor Dad",
    "The Alchemist",
    "Think and Grow Rich"
];


// Update dashboard book count
function updateBookCount() {
    document.getElementById("bookCount").textContent = books.length;
}


// TASK 7: Display complete book list
function displayBooks() {
    const result = books.map((book, index) =>
        (index + 1) + ". " + book
    ).join("<br>");

    document.getElementById("arrayResult").innerHTML =
        "<strong>Complete Book Collection</strong><br>" +
        (result || "No books available.");

    updateBookCount();
}


// TASK 8: Display fourth book
function showFourthBook() {
    document.getElementById("arrayResult").textContent =
        books[3]
            ? "Fourth Book: " + books[3]
            : "Fourth book is not available.";
}


// TASK 9: Add book using popup
function addBookPrompt() {
    const book = prompt("Enter a new book title:");

    if (book === null || book.trim() === "") return;

    books.push(book.trim());

    document.getElementById("arrayResult").textContent =
        "Last Entered Book: " + books[books.length - 1];

    updateBookCount();
}


// TASK 10: Find index of selected book
function findBookIndex() {
    const selected =
        document.getElementById("searchBook").value.trim();

    const index = books.findIndex(book =>
        book.toLowerCase() === selected.toLowerCase()
    );

    document.getElementById("arrayResult").textContent =
        index !== -1
            ? "Book Index: " + index +
              " (Array Position: " + (index + 1) + ")"
            : "Book not found.";
}


// TASK 11: Convert books to uppercase using map()
function uppercaseBooks() {
    const upperBooks = books.map(book => book.toUpperCase());

    document.getElementById("arrayResult").innerHTML =
        "<strong>Uppercase Book Collection</strong><br>" +
        upperBooks.map((book, index) =>
            (index + 1) + ". " + book
        ).join("<br>");
}


// TASK 12: Remove duplicate book titles
function removeDuplicates() {
    books = [...new Set(
        books.map(book => book.trim())
    )];

    displayBooks();

    alert("Duplicate books removed!");

    updateBookCount();
}


// TASK 13: Remove book using splice()
function removeBook() {
    const position =
        Number(document.getElementById("removePosition").value);

    if (
        !Number.isInteger(position) ||
        position < 1 ||
        position > books.length
    ) {
        alert("Enter a valid book position.");
        return;
    }

    const removed = books.splice(position - 1, 1);

    document.getElementById("arrayResult").textContent =
        "Removed Book: " + removed[0];

    updateBookCount();
}


// TASK 14: Insert book using splice()
function insertBook() {
    const title =
        document.getElementById("insertBook").value.trim();

    const position =
        Number(document.getElementById("insertPosition").value);

    if (!title) {
        alert("Enter a book title.");
        return;
    }

    if (
        !Number.isInteger(position) ||
        position < 1 ||
        position > books.length + 1
    ) {
        alert("Enter a valid insertion position.");
        return;
    }

    books.splice(position - 1, 0, title);

    document.getElementById("arrayResult").textContent =
        "Successfully inserted: " + title;

    document.getElementById("insertBook").value = "";
    document.getElementById("insertPosition").value = "";

    updateBookCount();
}


// =============================================
// TASKS 15-19: FUNCTIONS AND CALCULATIONS
// =============================================


// TASK 15: Library fine calculator
function calculateFine() {
    const firstValue =
        document.getElementById("fineValue1").value;

    const secondValue =
        document.getElementById("fineValue2").value;

    const operation =
        document.getElementById("fineOperation").value;

    if (firstValue === "" || secondValue === "") {
        alert("Enter both amounts.");
        return;
    }

    const a = Number(firstValue);
    const b = Number(secondValue);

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

    document.getElementById("fineResult").textContent =
        "Calculated Result: €" + result.toFixed(2);
}


// TASK 16: Borrowing fee function
// Library borrowing fee = €0.50 per day

function borrowingFee(days) {
    const dailyRate = 0.50;

    return days * dailyRate;
}

function calculateBorrowingFee() {
    const value =
        document.getElementById("borrowingDays").value;

    const days = Number(value);

    if (
        value === "" ||
        !Number.isInteger(days) ||
        days < 0
    ) {
        alert("Enter a valid number of days.");
        return;
    }

    const fee = borrowingFee(days);

    document.getElementById("borrowingResult").textContent =
        "Borrowing Days: " + days +
        " | Total Fee: €" + fee.toFixed(2);
}


// TASK 17: Total price of three books
function totalBookPrice(price1, price2, price3) {
    return price1 + price2 + price3;
}

function calculateTotalPrice() {
    const values = [
        document.getElementById("price1").value,
        document.getElementById("price2").value,
        document.getElementById("price3").value
    ];

    if (values.some(value => value === "")) {
        alert("Enter all three book prices.");
        return;
    }

    const prices = values.map(Number);

    if (prices.some(price =>
        !Number.isFinite(price) || price < 0
    )) {
        alert("Enter valid prices.");
        return;
    }

    const total = totalBookPrice(...prices);

    document.getElementById("priceResult").textContent =
        "Total Price: €" + total.toFixed(2);
}


// TASK 18: Check palindrome book ID
function isPalindrome(id) {
    const reversed = id.split("").reverse().join("");

    return id === reversed;
}

function checkPalindrome() {
    const id =
        document.getElementById("bookID").value.trim();

    if (!id) {
        alert("Enter a Book ID.");
        return;
    }

    document.getElementById("palindromeResult").textContent =
        isPalindrome(id)
            ? id + " is a Palindrome!"
            : id + " is not a Palindrome.";
}


// TASK 19: Calculate remaining borrowing days
function calculateRemainingDays() {
    const dateValue =
        document.getElementById("returnDate").value;

    if (!dateValue) {
        alert("Select a return date.");
        return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const returnDate = new Date(dateValue + "T00:00:00");

    const difference = returnDate - today;

    const days = Math.round(
        difference / (1000 * 60 * 60 * 24)
    );

    let message;

    if (days > 0) {
        message = days + " days remaining before return.";
    } else if (days === 0) {
        message = "The book must be returned today.";
    } else {
        message = Math.abs(days) + " days overdue!";
    }

    document.getElementById("daysResult").textContent = message;
}


// =============================================
// TASKS 20-23: INPUT AND VALIDATION
// =============================================


// TASK 20: Exactly 8-digit membership number
function validateMembership() {
    const number = prompt("Enter your 8-digit membership number:");

    if (number === null) return;

    const pattern = /^\d{8}$/;

    document.getElementById("membershipResult").textContent =
        pattern.test(number)
            ? "Valid Membership Number: " + number
            : "Invalid! Enter exactly 8 digits.";
}


// TASK 21: Distinguish numeric and string inputs
function compareInputs() {
    const value1 = prompt("Enter the first value:");
    const value2 = prompt("Enter the second value:");

    if (value1 === null || value2 === null) return;

    const isNumber1 =
        value1.trim() !== "" && Number.isFinite(Number(value1));

    const isNumber2 =
        value2.trim() !== "" && Number.isFinite(Number(value2));

    let result;

    if (isNumber1 && isNumber2) {
        result =
            "First Input Type: Number" +
            "<br>Second Input Type: Number" +
            "<br>Addition: " +
            (Number(value1) + Number(value2)) +
            "<br>Multiplication: " +
            (Number(value1) * Number(value2));
    } else {
        result =
            "First Input Type: " +
            (isNumber1 ? "Number" : "String") +
            "<br>Second Input Type: " +
            (isNumber2 ? "Number" : "String") +
            "<br>Combined Text: " + value1 + " " + value2;
    }

    document.getElementById("inputResult").innerHTML = result;
}


// TASK 22: Validate positive integer quantity
function validateQuantity() {
    const value =
        document.getElementById("quantity").value;

    const quantity = Number(value);

    const valid =
        value !== "" &&
        Number.isInteger(quantity) &&
        quantity > 0;

    document.getElementById("quantityResult").textContent =
        valid
            ? "Valid Quantity: " + quantity
            : "Invalid! Enter a positive integer.";
}


// TASK 23: Validate email address
function validateEmail() {
    const email =
        document.getElementById("emailCheck").value.trim();

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    document.getElementById("emailResult").textContent =
        pattern.test(email)
            ? "Valid Email Address!"
            : "Invalid Email Address!";
}


// =============================================
// TASKS 24-26: FORMS AND DATA HANDLING
// =============================================

// Store registered members
let members = [];

const memberForm = document.getElementById("memberForm");


// TASK 24: Register library member
memberForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const member = {
        name: document.getElementById("memberName").value.trim(),
        email: document.getElementById("memberEmail").value.trim(),
        phone: document.getElementById("memberPhone").value.trim(),
        category: document.getElementById("memberCategory").value,
        date: document.getElementById("registrationDate").value
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!member.name || !emailPattern.test(member.email)) {
        alert("Please enter a valid name and email.");
        return;
    }

    members.push(member);

    displayMembers();

    memberForm.reset();

    alert("Member registered successfully!");
});


// TASK 25: Display members in HTML table
function displayMembers() {
    const table = document.getElementById("memberTable");

    table.innerHTML = "";

    if (members.length === 0) {
        table.innerHTML =
            '<tr><td colspan="6" class="empty-cell">' +
            'No members registered yet.</td></tr>';
    }

    members.forEach((member, index) => {
        const row = document.createElement("tr");

        const values = [
            index + 1,
            member.name,
            member.email,
            member.phone,
            member.category,
            member.date
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        table.appendChild(row);
    });

    updateMemberCount();
}


// Update member statistics
function updateMemberCount() {
    document.getElementById("memberCount").textContent =
        members.length;

    document.getElementById("tableMemberCount").textContent =
        members.length + (members.length === 1 ? " Member" : " Members");
}


// TASK 26: Reset form and registered member information
memberForm.addEventListener("reset", function() {
    members = [];

    document.getElementById("memberTable").innerHTML =
        '<tr><td colspan="6" class="empty-cell">' +
        'No members registered yet.</td></tr>';

    updateMemberCount();
});


// =============================================
// TASKS 27-28: OBJECTS AND BOOK CARDS
// =============================================


// TASK 27: Create three book objects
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


// TASK 28: Store objects in an array
const libraryBooks = [book1, book2, book3];


// Display book objects as cards
function displayBookObjects() {
    const container = document.getElementById("bookCards");

    container.innerHTML = "";

    libraryBooks.forEach((book, index) => {
        const card = document.createElement("div");

        card.className = "book-card";

        const cover = document.createElement("div");
        cover.className = "book-cover";
        cover.textContent = "📖";

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        const year = document.createElement("p");
        year.textContent = "Publication Year: " + book.year;

        const category = document.createElement("p");
        category.textContent = "Category: " + book.category;

        const availability = document.createElement("p");
        availability.textContent =
            book.available ? "Available" : "Not Available";

        availability.className =
            book.available ? "available" : "unavailable";

        const button = document.createElement("button");
        button.textContent = "Change Card Colour";

        // TASK 30: Button click event
        button.addEventListener("click", function() {
            changeCardColor(card);
        });

        card.append(
            cover,
            title,
            author,
            year,
            category,
            availability,
            button
        );

        container.appendChild(card);
    });
}


// TASK 30: Change selected card background colour
function changeCardColor(card) {
    if (card.dataset.highlighted === "true") {
        card.style.backgroundColor = "";
        card.dataset.highlighted = "false";
    } else {
        card.style.backgroundColor = "#31594f";
        card.dataset.highlighted = "true";
    }
}


// Update available book count
function updateAvailableCount() {
    const count = libraryBooks.filter(book =>
        book.available
    ).length;

    document.getElementById("availableCount").textContent = count;
}


// =============================================
// TASK 29: COUNTDOWN TIMER
// =============================================

let remainingSeconds = 60;
let timerInterval = null;


// Update timer display
function updateTimerDisplay() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;

    const display =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    document.getElementById("countdown").textContent = display;
}


// TASK 29: Start countdown
function startTimer() {
    if (timerInterval !== null || remainingSeconds <= 0) {
        return;
    }

    document.getElementById("timerStatus").textContent =
        "Countdown is running...";

    timerInterval = setInterval(function() {
        remainingSeconds--;

        updateTimerDisplay();

        if (remainingSeconds <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;

            document.getElementById("timerStatus").textContent =
                "Borrowing countdown completed!";

            alert("Borrowing countdown has expired!");
        }

    }, 1000);
}


// Pause countdown
function pauseTimer() {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;

        document.getElementById("timerStatus").textContent =
            "Countdown paused.";
    }
}


// Reset countdown
function resetTimer() {
    clearInterval(timerInterval);

    timerInterval = null;
    remainingSeconds = 60;

    updateTimerDisplay();

    document.getElementById("timerStatus").textContent =
        "Timer reset. Ready to start.";
}


// =============================================
// INITIALIZE WEBSITE
// =============================================

updateTimerDisplay();
updateBookCount();
updateMemberCount();
updateAvailableCount();


// SIDEBAR ACTIVE NAVIGATION
document.querySelectorAll(".side-nav a").forEach(link => {
    link.addEventListener("click", function() {
        document.querySelectorAll(".side-nav a").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});


// =============================================
// END OF LIBRARYHUB PROJECT
// ALL 30 PRACTICAL TASKS INCLUDED
// =============================================
