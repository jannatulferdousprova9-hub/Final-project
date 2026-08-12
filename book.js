function openBooking() {
    document.getElementById("bookingForm").style.display = "block";
}

function closeBooking() {
    document.getElementById("bookingForm").style.display = "none";
}

function bookEvent() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let event = document.getElementById("event").value;

    if (name == "" || email == "" || event == "") {
        document.getElementById("message").innerHTML =
            "Please fill in all the information.";
            window.location.href="book.html";
  } 
    else {
        document.getElementById("message").innerHTML =
            "Booking successful! Thank you, " + name + ".";
    }
}           