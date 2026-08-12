function login(){
    let username = 
    document.getElementById("username").value;
    let password =
    document.getElementById("password").value;

    if(username==="jannat"&& password==="4321"){
        alert("Log in successfully");
        window.location.href="project.html";
        return false}

        else{
            document.getElementById("message").innerHTML="Invalid username or password.";

            return false;
        }
}