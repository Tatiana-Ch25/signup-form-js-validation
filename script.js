const signupForm = document.querySelector("#signup-form");

const usernameInput = document.querySelector("#username");
const emailInput = document.querySelector("#email");
const ageInput = document.querySelector("#age");
const countrySelect = document.querySelector("#country");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirmPassword");
const confirmPasswordError = document.querySelector("#confirm-password-error");
const usernamePattern = /^[A-Za-z0-9]+$/;

const successMessage = document.querySelector("#success-message");
const successText = document.querySelector("#success-text");

function addSuccess(element) {
    element.classList.add("success");
    element.classList.remove("invalid");
}

function addInvalid(element) {
    element.classList.add("invalid");
    element.classList.remove("success");
}


//-----------------USERNAME-------------INPUT------------------
usernameInput.addEventListener("input", event => {
    const username = event.target.value;

    if(username.length === 0) {
        usernameInput.classList.remove("success", "invalid");
   
    } else if (
        usernamePattern.test(username) && 
        username.length >=3 && 
        username.length <=20 
    ) {
          addSuccess(usernameInput);
    } else {
        addInvalid(usernameInput);
    }
}); 

//---------------------EMAIL ---------------INPUT------------

emailInput.addEventListener("input", event => {
    const email = event.target.value;

    if(email.length === 0) {
        emailInput.classList.remove("success", "invalid");
   
    } else if (emailInput.validity.valid) {
        addSuccess(emailInput);
    } else {
        addInvalid(emailInput);
    }
});

// ------------AGE-----------INPUT---------------------------------

ageInput.addEventListener("input", event => {
    const age = event.target.value;

    if (age === "") {
         ageInput.classList.remove("success", "invalid");

    }  else if(age >= 18 && age <= 100 ) {
         addSuccess(ageInput);
    } else {
        addInvalid(ageInput);
    }
});

//------------------COUNTRY-----------INPUT------------------------------

countrySelect.addEventListener("change", event => {
    const country = event.target.value;
    
    if (country === "") {
        countrySelect.classList.remove("success", "invalid");

    }  else {
        addSuccess(countrySelect);
    }
});

//--------Function ---------PASSWORD VALIDATION----------------
function validatePasswords() {
    if(confirmPasswordInput.value === "") {
        confirmPasswordInput.classList.remove("success", "invalid");
        confirmPasswordError.textContent = "";
        return false;
    }

    if (passwordInput.value === confirmPasswordInput.value) {
        addSuccess(confirmPasswordInput);
        confirmPasswordError.textContent = "";

        return true;
    }

    addInvalid(confirmPasswordInput);
    confirmPasswordError.textContent = "Passwords do not match";

    return false;
}
    
//--------------------CONFIRM PASSWORD------VALIDATION
confirmPasswordInput.addEventListener("input", () => {
    validatePasswords();
    
});

//-------------------SUBMIT THE SIGN UP FORM--------------------
signupForm.addEventListener("submit", event => {
    event.preventDefault();

    if(!validatePasswords()) {
        return;
    }

    const formData = new FormData(signupForm);

    const username = formData.get("username");

    signupForm.hidden = true;
    successMessage.hidden = false;

    successText.textContent = `Welcome, ${username}! Your account has been created successfully.`;
});
