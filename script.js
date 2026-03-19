const form = document.getElementById("bookingForm");
const list = document.getElementById("bookingList");

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

// Show saved bookings
function displayBookings() {
list.innerHTML = "";

bookings.forEach((b) => {
const li = document.createElement("li");
li.textContent = `${b.name} booked ${b.service} on ${b.date}`;
list.appendChild(li);
});
}

displayBookings();

form.addEventListener("submit", function(e) {
e.preventDefault();

const booking = {
name: document.getElementById("name").value,
email: document.getElementById("email").value,
service: document.getElementById("service").value,
date: document.getElementById("date").value
};

bookings.push(booking);
localStorage.setItem("bookings", JSON.stringify(bookings));

alert("Booking successful!");

form.reset();
displayBookings();
});