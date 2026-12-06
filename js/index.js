function myname(){
    return "John Doe";
}

const form = document.getElementById("applicationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let age = Number(document.getElementById("age").value);
    let position = document.getElementById("position").value;

    let message = document.getElementById("message");

    if (age < 18) {

        message.style.display = "block";
        message.style.background = "#fef2f2";
        message.style.color = "#b91c1c";
        message.style.border = "1px solid #fecaca";
        message.innerHTML =
            "Sorry " + name + ", you are not eligible for this job because you must be at least 18 years old.";

    } else {

        message.style.display = "block";
        message.style.background = "#ecfdf5";
        message.style.color = "#166534";
        message.style.border = "1px solid #bbf7d0";
        message.innerHTML =
            "Congratulations " + name +
            "! Your application for " + position +
            " has been successfully submitted. We will contact you at " +
            email + ".";

        form.reset();
    }

});
