function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
        alert("Please fill in all fields");
    } 
    else if (user === "johnrey" && pass === "12345") {
        alert("Login successful!");
    } 
    else {
        alert("Invalid username or password");
    }
}
