"use strict";

const name_player = document.querySelector("#name-player");

//Load and show player name 
async function loadPlayerName() {
    const response = await fetch("/api/player-name");
    const player = await response.json();
    name_player.textContent = player.name;
}

loadPlayerName()