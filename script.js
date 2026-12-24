// Booking form validation
const bookForm = document.getElementById("bookForm");
if (bookForm) {
    bookForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        if (name === "" || phone === "" || date === "" || time === "") {
            alert("Please fill in all fields.");
            return;
        }
        if (!/^07\d{8}$/.test(phone)) {
            alert("Phone must be 10 digits and start with 07.");
            return;
        }
        alert("Appointment booked successfully!");
        bookForm.reset();
    });
}

// Login form validation
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (email === "" || password === "") {
            alert("Please enter email and password.");
            return;
        }
        if (password.length < 6) {
            alert("Password must be at least 6 characters.");
            return;
        }
        alert("Login form is valid (server check comes later).");
    });
}