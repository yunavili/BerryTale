"use strict";

const start_screen = document.querySelector("#start-screen");
const start = document.querySelector("#start-btn");
const name_dialog = document.querySelector("#name-input");

//player enter his name before playing game
start.addEventListener("click", () => {
    name_dialog.show();
    //Darken the start screen when the dialog opens 
    start_screen.classList.add("dark-background");  
})





