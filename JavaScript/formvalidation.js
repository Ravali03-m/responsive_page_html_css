// You have a login form. How will you check whether the username and password fields are empty before submission?

function validationForm(){
    let username=document.getElementById("userName").value.trim();
    let password=document.getElementById("password").value.trim();
    if(username===""||password===""){
        alert("please enter username and password");
        return false;
    }
    alert("form Submitted successfully \n Welcome "+ username);
    return true;
}










