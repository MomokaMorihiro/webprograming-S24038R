const correctPin = "1234";

let inputPin = "";


let attempts = 3;


const display = document.getElementById("display");
const attemptsText = document.getElementById("attempts");


const buttons = document.querySelectorAll(".num");


for (let i = 0; i < buttons.length; i=i+1) {

    
    buttons[i].addEventListener("click", function () {

        if (attempts === 0) {
            return;
        }

        if (inputPin.length < 4) {

            inputPin += buttons[i].innerText;

            display.innerText =
                "PIN: " + "*".repeat(inputPin.length);
        }
    });


    buttons[i].addEventListener("mouseover", function () {
        buttons[i].style.backgroundColor = "yellow";
    });

    buttons[i].addEventListener("mouseout", function () {
        buttons[i].style.backgroundColor = "";
    });
}


document.getElementById("enter").addEventListener("click", function () {

    if (attempts === 0) {
        return;
    }

    if (inputPin === correctPin) {

    
        const successMessage = document.createElement("p");

        successMessage.innerText = "Access Granted!";

        document.body.appendChild(successMessage);

        
        window.location.href = "2nd.html";

    } else {

        attempts--;

        attemptsText.innerText =
            "Attempts left: " + attempts;

        display.innerText = "Wrong PIN!";

        inputPin = "";

        if (attempts === 0) {

            const deniedMessage =
                document.createElement("p");

            deniedMessage.innerText =
                "Access Denied";

            document.body.appendChild(deniedMessage);
        }
    }
});