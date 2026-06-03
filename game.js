const rollBtn =
document.getElementById("rollBtn");

const diceResult =
document.getElementById("diceResult");

const prizeResult =
document.getElementById("prizeResult");

rollBtn.addEventListener("click", function(){

    let dice =
    Math.floor(Math.random() * 6) + 1;

    diceResult.innerText =
    "🎲 " + dice;

    if(dice === 1){

        prizeResult.innerText =
        "Congratulations! Next Stay 10% OFF!";

    }

    else if(dice >= 2 && dice <= 4){

        prizeResult.innerText =
        "You won a 500 Yen Shop Coupon!";

    }

    else{

        prizeResult.innerText =
        "No Prize This Time. Thank You!";

    }

});