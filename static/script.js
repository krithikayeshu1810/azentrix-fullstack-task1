document.getElementById("contactForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.querySelector('input[type="text"]').value;
    let email = document.querySelector('input[type="email"]').value;
    let message = document.querySelector("textarea").value;

    if(name === "" || email === "" || message === ""){
        alert("Please fill all fields!");
    }
    else{
        alert("Message sent successfully!");
    }

});