"use strict";

const gameWin = document.querySelector("#game-win");
const gameOver = document.querySelector("#game-over");

//Display gameWin or gameOver depend on the player's result
function showResult(result) {
    if (result.berries >= 10) {
        gameWin.style.display  = "flex";
    } else {
        gameOver.style.display = "flex";
    }
}

//Load the player's result
async function loadGameResult() {
    try {
        // TODO: API URL matches the Flask route?
        const response = await fetch("/api/game-result");
        
        if(!response.ok) {
        throw new Error("Failed to load result.")
        }
        const result = await response.json();

        if(result){
        showResult(result);
        }     
    } catch (error) {
        console.log (error);
    }
}

// loadGameResult();

// test data, remove when Flask is connected
const testResult = {
    name: "Anna",
    berries: 9
};
showResult(testResult);