
document.getElementById("myForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;
    let email = document.getElementById("email").value;
    let reason = document.getElementById("reason").value;
    let message = document.getElementById("message").value;

    if (firstName == "") {
        alert("Please enter your first name.");
    }

    else if (lastName == "") {
        alert("Please enter your last name.");
    }

    else if (email == "" || !email.includes("@")) {
        alert("Please enter a valid email address.");
    }

    else if (reason == "") {
        alert("Please choose a reason for your inquiry.");
    }

    else if (message == "") {
        alert("Please enter a message.");
    }

    else {
        alert("Thank you! Your form has been submitted.");
    }

});
