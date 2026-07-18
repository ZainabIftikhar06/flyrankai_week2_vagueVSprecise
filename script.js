const form = document.getElementById("settingsForm");
const submitBtn = document.getElementById("submitBtn");
const success = document.getElementById("successMessage");

const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    age: document.getElementById("age"),
    password: document.getElementById("password")
};

const errors = {
    name: document.getElementById("nameError"),
    email: document.getElementById("emailError"),
    age: document.getElementById("ageError"),
    password: document.getElementById("passwordError")
};

const touched = {
    name:false,
    email:false,
    age:false,
    password:false
};

const emailRegex =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const passwordRegex =
/^(?=.*[A-Z])(?=.*\d).{8,}$/;

function validateName(show=false){

    const value = fields.name.value.trim();

    if(value===""){
        if(show) errors.name.textContent="Name is required.";
        return false;
    }

    if(value.length<2){
        if(show) errors.name.textContent="Name must be at least 2 characters.";
        return false;
    }

    errors.name.textContent="";
    return true;
}

function validateEmail(show=false){

    const value = fields.email.value.trim();

    if(value===""){
        if(show) errors.email.textContent="Email is required.";
        return false;
    }

    if(!emailRegex.test(value)){
        if(show) errors.email.textContent="Please enter a valid email address.";
        return false;
    }

    errors.email.textContent="";
    return true;
}

function validateAge(show=false){

    const value = fields.age.value.trim();

    if(value===""){
        errors.age.textContent="";
        return true;
    }

    const age = Number(value);

    if(age<13 || age>120){
        if(show) errors.age.textContent="Age must be between 13 and 120.";
        return false;
    }

    errors.age.textContent="";
    return true;
}

function validatePassword(show=false){

    const value = fields.password.value;

    if(value===""){
        if(show) errors.password.textContent="Password is required.";
        return false;
    }

    if(!passwordRegex.test(value)){
        if(show){
            errors.password.textContent =
            "Password must be at least 8 characters and include one uppercase letter and one number.";
        }
        return false;
    }

    errors.password.textContent="";
    return true;
}

function formValid(){

    return (
        validateName() &&
        validateEmail() &&
        validateAge() &&
        validatePassword()
    );

}

function updateButton(){

    submitBtn.disabled = !formValid();

}

fields.name.addEventListener("blur",()=>{
    touched.name=true;
    validateName(true);
    updateButton();
});

fields.email.addEventListener("blur",()=>{
    touched.email=true;
    validateEmail(true);
    updateButton();
});

fields.age.addEventListener("blur",()=>{
    touched.age=true;
    validateAge(true);
    updateButton();
});

fields.password.addEventListener("blur",()=>{
    touched.password=true;
    validatePassword(true);
    updateButton();
});

/* Validate silently while typing only to enable/disable button.
   Error messages are NOT shown during typing. */

Object.values(fields).forEach(field=>{

    field.addEventListener("input",updateButton);

});

form.addEventListener("submit",function(e){

    e.preventDefault();

    const valid =
        validateName(true) &
        validateEmail(true) &
        validateAge(true) &
        validatePassword(true);

    if(!valid){

        success.textContent="";
        updateButton();
        return;

    }

    success.textContent="Settings saved successfully!";

    form.reset();

    updateButton();

});
