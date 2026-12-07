"use strict";

const card1 = document.querySelector("#card_1")
const card2 = document.querySelector("#card_2")
const between_selector = document.getElementById("selector_between")
const beyond_selector = document.getElementById("selector_beyond")

const action_display = document.getElementById("action_side")
const result_window = document.getElementById("result_window")

const result_count = document.getElementById("result_count")

const result_wins = document.getElementById("result_win")
const result_loses = document.getElementById("result_lose")

let enemy_picture = document.getElementById("opponent_picture")
let enemy_name = document.getElementById("opponent_name")



// let win_check = true

// let wins = 0
// let loses = 0

let win_check 

let wins 
let loses 

// Enemies

const enemies = {
    bear: {name: "Bear", image: "../image/avatars/bear.png"},
    joki: {name: "Joki", image: "../image/avatars/joki.png"},
    ukko: {name: "Ukko", image: "../image/avatars/ukko.png"},
    granny: {name: "Granny", image: "../image/avatars/mummo.png"},
};




// shuffles the deck and give 2 random cards in the beginning
function cardsRandom() {
  const max_cards = 25;

  let number1 = Math.floor(Math.random() * 25) + 1;
  let number2 = Math.floor(Math.random() * 25) + 1;

  if (Math.abs(number1 - number2) <= 1) {
    if (number1 >= number2) {
      number1 = Math.min(max_cards, number1 + 5);
    } else {
      number2 = Math.min(max_cards, number2 + 5);
    }
  }

  if (number1 === number2) {
    number2 = number1 > 1 ? number1 - 1 : number1 + 1;
  }

  card1.textContent = String(number1);
  card2.textContent = String(number2);

  console.log("New cards: ", number1, number2)
}

// gets cards' values, convets into numbers and divides into maximun and minumum values
function getCardsValue() {
    const val1 = Number(card1.textContent)
    const val2 = Number(card2.textContent)

    if(Number.isNaN(val1) || Number.isNaN(val2) || val1 === val2) {
        return null;
    }

    return {
        min: Math.min(val1, val2),
        max: Math.max(val1, val2)
    };
}

// creates a number 
function getWinValue() {
    return Math.floor(Math.random() * 25) + 1;
}

// player guess that the number is between given cards' values
function playBetween() {
    const win_value = getWinValue()
    const cards_value = getCardsValue()
    win_check = cards_value !== null && win_value > cards_value.min && win_value < cards_value.max;
    console.log({win_value, win_check});
    show_result(win_value)
}

// player guess that the number is beyond given cards' values
function playBeyond() {
    const win_value = getWinValue()
    const cards_value = getCardsValue()
    win_check = cards_value !== null && (win_value < cards_value.min || win_value > cards_value.max);
    console.log({win_value, win_check})
    show_result(win_value)
}

// hides game display and makes result display visible
function cardsToResult() {
    action_display.style = "visibility: hidden"
    result_window.style = "visibility: visible"

}

// hides result window and shows game display again
function resultToCards() {
    result_window.style = "visibility: hidden"
    action_display.style = "visibility: visible"
}

// determines whether player wins or lose, shows it on the result display and counts results
function show_result(number) {
    if (win_check === false) {
    
    cardsToResult()    
    result_window.style.backgroundColor = "rgb(205, 90, 80)"   // berry red
    result_window.style.borderColor = "rgb(150, 60, 52)"       // same color, darker
    result_window.style.color = "rgb(250, 242, 224)"
    result_window.textContent = `${number} — YOU LOSE!`
    loses ++
    console.log(wins, loses)
    } else if (win_check === true) {
    cardsToResult()    
    result_window.style.backgroundColor = "rgb(105, 160, 85)"   // berry green
    result_window.style.borderColor = "rgb(75, 115, 60)"        // same color, darker
    result_window.style.color = "rgb(250, 242, 224)"
    result_window.textContent = `${number} — YOU WIN!`
    wins ++
    console.log(wins, loses)
    
    }
 
}

// makes the score visible and changes it
function roundResultCounting() {
    result_count.style = "visibility: visible"
    result_wins.textContent = `Wins: ${wins}`
    result_loses.textContent = `Loses: ${loses}`
}

// reset scores for each new enemy
function startCardGame(enemy){
    
    wins = 0;
    loses = 0;
    win_check = true;

    // show the enemy
    const opponent = enemies[enemy];
    if(opponent){
        enemy_name.textContent = opponent.name;
        enemy_picture.src = opponent.image;
    }

    // reset the cardgame display
    resultToCards();
    roundResultCounting();

    cardsRandom();
}


// these two play the game 
between_selector.addEventListener("click", (evt) => {
    evt.preventDefault()
    playBetween()
    roundResultCounting()
    if(wins === 3 || loses === 3) {
    gameResultDisplay()
} else {
    setTimeout(function () {
    resultToCards()
    
    cardsRandom()
    }, 2500)
}
})

beyond_selector.addEventListener("click", (evt) => {
    evt.preventDefault()
    playBeyond()
    roundResultCounting()
    if(wins === 3 || loses === 3) {
    gameResultDisplay()
} else {
    setTimeout(function () {
    resultToCards()
    
    cardsRandom()
    }, 2500)
}
})

function gameResultDisplay() {
    console.log("1. gameResutDisplay is running!");

    let result = wins === 3 ? 2 : -2; 
    const enemy = enemy_name.textContent;
    if ((enemy === "Granny" || enemy === "Ukko") && result > 0) { // fighting the Granny or Ukko dosen't give the player berries
        result = 0;
    };

    console.log("2. Result:", result);

    setTimeout(() => {
        console.log("3. Calling cardgame_finished()");
        cardgame_finished(result);
    }, 2500);
}
