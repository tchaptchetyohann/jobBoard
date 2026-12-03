
const form = document.getElementById("accountForm");

const registerFields = document.getElementById("registerFields");
const loginFields = document.getElementById("loginFields");

const formTitle = document.getElementById("formTitle");
const formDescription = document.getElementById("formDescription");
const submitButton = document.getElementById("submitButton");
const switchButton = document.getElementById("switchButton");
const switchText = document.getElementById("switchText");
const result = document.getElementById("result");
let role = document.getElementById("role");
let companyField = document.getElementById("companyField");


let isRegistering = true;

let User={
     name:"",
    email:"",
    password:"",
    phone:"",
    role:"",
    company:"",
    constructor(name, email, password, phone, role,company){
         this.name = name;
         this.email = email;
         this.password = password;
         this.phone = phone;
         this.role = role;
         if(company==""){
             this.company = "NA"
         }
         else{
             this.company = company;
         }
    }
}
role.addEventListener("click", (e) => {
    if(role.value==="Employer"){
        companyField.hidden=false;
    }
    else{
        companyField.hidden=true;
    }
})
// Switch between Register and Login
switchButton.addEventListener("click", () => {

    isRegistering = !isRegistering;

    registerFields.hidden = !isRegistering;
    loginFields.hidden = isRegistering;


    formTitle.textContent = isRegistering ? "Create an Account" : "Welcome Back";

    formDescription.textContent = isRegistering
        ? "Join our platform and find your next opportunity."
        : "Login to access your account.";

    submitButton.textContent = isRegistering ? "Create Account" : "Login";

    switchText.firstChild.textContent = isRegistering ? "Already have an account? " : "Don't have an account? ";

    switchButton.textContent = isRegistering ? "Login" : "Register";

    result.textContent = "";
});

// Form submission
form.addEventListener("submit", (event) => {

    event.preventDefault();

    if (isRegistering) {

        const fullname = document.getElementById("fullname").value;
        const email = document.getElementById("email").value;
        const role = document.getElementById("role").value;
        const password = document.getElementById("password").value;
        const company = document.getElementById("company").value;

        console.log({ fullname, email, role, password });

        if (fullname === ""||email===""||role===""||password===""||company==="") {
            alert("Please enter the required fields");
        }
        else{
            fetch("process.php",{
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: new URLSearchParams({
                    fullname: fullname,
                    email: email,
                    role: role,
                    password: password,
                    company: company,

                })
            }).then((response) => { return response.json(); })
                .then(data => {


                    if (data.success) {

                        result.textContent = data.message;

                        isRegistering = false;

                        registerFields.hidden = true;
                        loginFields.hidden = false;


                        formTitle.textContent = "Welcome Back";
                        formDescription.textContent = "Login to access your account.";
                        submitButton.textContent = "Login";

                        switchText.firstChild.textContent = "Don't have an account? ";
                        switchButton.textContent = "Register";

                    } else {

                        result.textContent = data.message;
                        alert(data.message);

                    }


                }).catch((error) => {
                alert(error);
                console.log(error)});
        }







    } else {

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("password").value; // Make sure this matches your login password input ID!

        registerFields.hidden = true;
        loginFields.hidden = false;

        if(email==="" || password===""){
            alert("Please enter required field");
        }
        else{
            fetch("auth.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: new URLSearchParams({
                    email: email,
                    password: password,
                })
            })
                .then((response) => { return response.json(); })
                .then(data => {
                    console.log(data.user);// Logs the whole object (including any database error!)
                    if (data.success) {
                        if (data.user.Role === "Job Seeker") {

                            localStorage.setItem("user", JSON.stringify(data.user));

                            window.location.href="index.html";
                            //let user = JSON.parse(localStorage.getItem("user"));

                        }
                        else{
                            localStorage.setItem("user", JSON.stringify(data.user));

                            window.location.href="employer.html";
                        }
                    }
                })
                .catch((error) => { console.log(error); });
        }



    }

});
