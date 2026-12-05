"use strict";

const leaderboardBody = document.querySelector("#leaderboard-body");
const result_section = document.querySelector("#result-section");
const player_result = document.querySelector("#player-result");

const medals = [
  "../image/gold-medal.png",
  "../image/silver-medal.png",
  "../image/bronze-medal.png"
];

//Create leaderboard showing top 5 players
function showLeaderboard(players) {
  leaderboardBody.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    const tr = document.createElement("tr");
    let player = players[i];

    //each row in leaderboard will display the rank, player name and berries
    const rankBoard = document.createElement("td");
    const nameBoard = document.createElement("td");
    const berriesBoard = document.createElement("td");

    //style medals instead of number for top 3
    if (i < 3) {
      const img = document.createElement("img");
      img.src = medals[i];
      img.alt = `Rank ${i+1}`;
      rankBoard.appendChild(img);
    } else {
      rankBoard.textContent = i+1;
    }

    //show "----" when data player is not available
    nameBoard.textContent = player ? player.name: "-----";
    berriesBoard.textContent = player ? player.berries: "-----";

    tr.appendChild(rankBoard);
    tr.appendChild(nameBoard);
    tr.appendChild(berriesBoard);

    leaderboardBody.appendChild(tr);
}
}

//Show player's result
function showPlayerResult (result) {
  player_result.textContent = `Your result: Rank ${result.rank} - Berries ${result.berries} L`;
  
  result_section.style.display = "block";
}

//Load leaderboard when opening the page
async function loadLeaderboard() {
  try {
    // fetch top 5 players from the Flask API
    const response = await fetch("/api/leaderboard");
    
    if(!response.ok) {
      throw new Error("Failed to load leaderboard.")
    }
    const players = await response.json();

    showLeaderboard(players);
  } catch (error) {
    console.log (error);
    showLeaderboard([]);
  }
}

//Load this information when after the player finished the game
async function loadPlayerResult() {
  try {
    // fetch data of the player from the Flask API
    const response = await fetch("/api/player-result");
    
    if(!response.ok) {
      throw new Error("Failed to load result.")
    }
    const result = await response.json();

    //Flask returns JSON null if no player result exists, showPlayerResult is hidden
    if(result){
      showPlayerResult(result);
    }
  } catch (error) {
    console.log (error);
  }
}

loadLeaderboard();

if (window.location.search === "?showResult") {
  loadPlayerResult();
}
