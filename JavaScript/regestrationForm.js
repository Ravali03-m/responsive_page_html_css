const form = document.getElementById("registration-form");

const nameInput = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const phonenumber = document.getElementById("phone");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const confirmPasswordError = document.getElementById("confirm-password-error");
const phonenumberError = document.getElementById("phonenumber-error");


form.addEventListener("submit",function(event){
    event.preventDefault();
     
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhonenumberValid = validatePhonenumber();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();

    if(isNameValid && isEmailValid && isPhonenumberValid && isPasswordValid && isConfirmPasswordValid){
        alert("Registration Successful");
    }
    else{
        alert("Registration unsuccessful")
    }
    
});
email.addEventListener("blur", function() {
    validateEmail();
});
nameInput.addEventListener("input",function(){
    validateName();
});
password.addEventListener("blur", validatePassword);

function validateName(){
 const fullName = nameInput.value.trim();
 if(fullName === ""){
    nameError.textContent = "Name is required";
    return false;
 }
 if(fullName.length<3){
    nameError.textContent = "Invalid Name";
    return false;
 }
 nameError.textContent = "";
 return true;
}
function validatePhonenumber(){
    const phone = phonenumber.value.trim();
    const pattern = /^\d{10}$/;
    if(phone === ""){
        phonenumberError.textContent = "Enter a valid phone number";
        return false;
    }
    if(pattern.test(phone)){
        phonenumberError.textContent = "";
        return true;
    }
    else{
       phonenumberError.textContent = "Phone number should be exactly 10 digits";
        return false;
    }
}
function validateEmail(){
    const emailValue = email.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(emailValue === ""){
        emailError.textContent = "Email field cannot be empty";
        return false;
    }
    if(pattern.test(emailValue)){
       emailError.textContent = "";
        return true;
    }
    else{
        emailError.textContent = "Enter a valid email";
        return false;
    }
}


function validatePassword(){
    const passwordValue = password.value;
    const pattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$#])[A-Za-z\d@$#]{8,}$/
    if(passwordValue === ""){
        passwordError.textContent = "Password filed cannot be empty";
        return false;
    }
    if(pattern.test(passwordValue)){
        passwordError.textContent = "";
        return true;
    }
    else{
        passwordError.textContent = "Enter valid password";
        return false;
    }
}

function validateConfirmPassword(){
    const passwordValue = password.value;
    const confirmPasswordValue = confirmPassword.value;
    if(confirmPasswordValue === ""){
        confirmPasswordError.textContent = "Confirm password field cannot be empty";
    }
    if(passwordValue === confirmPasswordValue){
        confirmPasswordError.textContent = "";
        return true;
    }
    else{
        confirmPasswordError.textContent = "password and confirm-password mis-match";
        return false;
    }
}




