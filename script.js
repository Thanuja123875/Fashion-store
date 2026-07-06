function validateForm() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phonePattern = /^[0-9]{10}$/;

    if (name == "") {
        alert("Please enter your name");
        return false;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email");
        return false;
    }

    if (!phonePattern.test(phone)) {
        alert("Please enter a valid 10-digit phone number");
        return false;
    }

    if (message == "") {
        alert("Please enter your message");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}

let buttons = document.querySelectorAll(".card button");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        alert("Thank you for shopping with Fashion Store!");
    });
});