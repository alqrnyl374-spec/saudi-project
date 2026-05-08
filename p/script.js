function welcome() {
    alert("Welcome to Saudi Arabia!");
}

function validateForm() {
    let email = document.getElementById("email").value;

    if (!email.includes("@")) {
        alert("Invalid email!");
        return false;
    }
}