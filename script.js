/*const form = documen.getElementById("myForm");
form.addEventListener("submit",function(e)){
    e.preventDefault();//stop from submit
    let name = document.getElementById("name").value.trim();
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmpassword").value.trim();
    let valid = true;
    //clear errors
    document.querySelectorAll(".error").forEach((el) => (el.innerText = ""));
    //name
    if(name === ""){
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    }
    
    
}*/
/*document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault();

    let isValid = true;
    let fields = [
        { id: "fullname", name: "Full Name" },
        { id: "username", name: "Username" },
        { id: "email", name: "Email" },
        { id: "phone", name: "Phone Number" },
        { id: "password", name: "Password" },
        { id: "confirmpassword", name: "Confirm Password" }
    ];

    // Reset previous red borders
    fields.forEach(field => {
        document.getElementById(field.id).style.borderBottom = "2px solid #bfbfbf";
    });

    // Validation of empty fields
    fields.forEach(field => {
        if (document.getElementById(field.id).value.trim() === "") {
            document.getElementById(field.id).style.borderBottom = "2px solid red";
            isValid = false;
        }
    });

    // Password match check
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmpassword").value.trim();
    
    if (password !== confirmPassword && confirmPassword !== "") {
        document.getElementById("password").style.borderBottom = "2px solid red";
        document.getElementById("confirmpassword").style.borderBottom = "2px solid red";
        isValid = false;
        alert("Passwords do not match!");
        return;
    }

    // Gender validation
    let genderSelected = document.querySelector("input[name='gender']:checked");
    if (!genderSelected) {
        alert("Please select your gender!");
        isValid = false;
    }

    // Success message
    if (isValid) {
        alert("Registration Successful!");
        this.submit();
    } else {
        alert("Please fill all required fields!");
    }
});
*/
document.querySelector("form").addEventListener("submit", function(event) {

    event.preventDefault();

    let valid = true;

    // Clear previous error messages and borders
    document.querySelectorAll(".error").forEach(e => e.innerText = "");
    document.querySelectorAll("input").forEach(i => i.classList.remove("error-border"));

    // Getting input values
    let fullname = document.getElementById("fullname");
    let username = document.getElementById("username");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");
    let password = document.getElementById("password");
    let confirmpassword = document.getElementById("confirmpassword");

    // Validation
    if(fullname.value.trim() === ""){
        document.getElementById("nameError").innerText = "Full name is required";
        fullname.classList.add("error-border");
        valid = false;
    }
    if(username.value.trim() === ""){
        document.getElementById("usernameError").innerText = "Username is required";
        username.classList.add("error-border");
        valid = false;
    }
    if(email.value.trim() === ""){
        document.getElementById("emailError").innerText = "Email is required";
        email.classList.add("error-border");
        valid = false;
    }
    if(phone.value.trim() === ""){
        document.getElementById("phoneError").innerText = "Phone number is required";
        phone.classList.add("error-border");
        valid = false;
    }
    if(password.value.trim() === ""){
        document.getElementById("passwordError").innerText = "Password is required";
        password.classList.add("error-border");
        valid = false;
    }
    if(confirmpassword.value.trim() === ""){
        document.getElementById("confirmError").innerText = "Confirm your password";
        confirmpassword.classList.add("error-border");
        valid = false;
    }
    if(password.value !== "" && confirmpassword.value !== "" && password.value !== confirmpassword.value){
        document.getElementById("confirmError").innerText = "Passwords do not match";
        confirmpassword.classList.add("error-border");
        password.classList.add("error-border");
        valid = false;
    }

    // Gender validation
    let genderSelected = document.querySelector("input[name='gender']:checked");
    if(!genderSelected){
        alert("Please select your gender!"); // OR we can show error text below gender section
        valid = false;
    }

    if(valid){
        this.submit();
    }
});
