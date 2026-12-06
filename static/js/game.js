"use strict";

// these will be used to switch between the level and the cardgame. (hiding one, and showing other through css display)
const main = document.querySelector("main"); // level section
const cardgame = document.querySelector("#cardgame_container"); // cardgame section

// this is used for showing messages after getting or losing berries
const berry_message_container = document.querySelector("#berry_message_container");

let currentLevel = 1;
let basket_amount = 0; // how much berries player has
let has_boot = false; // level 3 boot


// loads the new level, without need of changing the html file. Reads the new level elements from levels.js
function loadlevel(levelNumber) {

    const allElements = [...commonElements, ...levels[levelNumber].elements]; // from levels.js
    main.innerHTML = ""; // clears the main page before creating new objects

    main.style.backgroundImage = `url("${levels[levelNumber].background}")`

    // for loop that creates every element of the level
    for (let i = 0; i < allElements.length; i++) {
        const element = allElements[i];
        const gameObject = document.createElement("div");
        gameObject.id = element.id;
        gameObject.className = element.className;

        createElementContent(gameObject, element); 
        addElementAction(gameObject, element); // add the actions (clickable functions for some elements)

        main.appendChild(gameObject); // adding the element to main
    };
};

// creates the actual content of elements based on the levels.js
function createElementContent(gameObject, element) {
    
    if (element.image) {

        if (gameObject.id == "inventory-boot" && has_boot == false) { // dosen't create boot if player don't have it
            return;
        }

        const art = document.createElement("img");
        art.src = element.image;
        art.alt = element.alt;

        if (gameObject.id == "berry-basket") { // keep the right artwork on berry-basket when changing level
            art.src = check_basket_status();
        }
        
        gameObject.appendChild(art);
    }

    if (element.text) { // Creates text instead of image. Only needed in level 5 granny scene. 
        const textbox = document.createElement("p");
        const textbox2 = document.createElement("p");
        textbox.innerText = element.text;
        textbox2.innerText = element.text2;
        gameObject.append(textbox, textbox2);
    }
}

// creates the actions for the elements
function addElementAction(gameObject, element) {

    // COMMON ELEMENTS

    if (element.action == "empty"){ // make bushes be empty after click
        gameObject.addEventListener("click", function (evt) {
            const img = gameObject.querySelector("img");
            img.src = element.emptyImage;
            add_to_the_basket(2);
        }, {once: true});
    }


    if (element.action == "arrow") {
            gameObject.addEventListener("click", function (evt) {
                if (currentLevel < 5) {
                    currentLevel += 1;
                    loadlevel(currentLevel);
                } else {
                    finish_the_game(); // last arrow on level 5
                }
            }, {once: true})
    }

    // LEVEL 1 ELEMENTS 

    if (element.action == "bear") {
        gameObject.addEventListener("click", function (evt) {
            const img = gameObject.querySelector("img");
            img.src = element.emptyImage;

            // creating bear
            const bear = document.createElement("img")
            bear.src = element.bearImage;   
            bear.id = "bear";
            gameObject.appendChild(bear);

            bear.addEventListener("animationend", function () {  // makes the game finish the animation before cardgame
                launch_cardgame("bear");
            }, {once: true});
        
        }, { once: true });
    } 

    // LEVEL 2 ELEMENTS

    if (element.action == "joki") {
        gameObject.addEventListener("click", function (evt) {
            const img = gameObject.querySelector("img");
            img.src = element.emptyImage;
            launch_cardgame("joki");        
        }, { once: true });
    } 


    // LEVEL 3 ELEMENTS

    if (element.action == "boot") { // creates animation for the boot
        gameObject.addEventListener("click", function (evt) {
            gameObject.style.animation = "collect 0.5s forwards";
            has_boot = true;
        }, {once: true})
    }

    if (element.action == "box") {
            gameObject.addEventListener("click", function (evt) {
            add_to_the_basket(1.5);
        }, {once: true})
    }

    // LEVEL 4 ELEMENTS

    if(element.action == "ukko") { // creates dialog for ukko
        gameObject.addEventListener("click", ukko_dialog, {once:true});
    }

    // LEVEL 5 ELEMENTS

    if(element.action == "granny") {
        const fightButton = document.createElement("button")
        fightButton.id = "fightButton"
        fightButton.className = "dialog";
        fightButton.textContent = "Fight";
        gameObject.appendChild(fightButton);
        const arrow = document.querySelector("#arrow");
        arrow.style.display = "none"; // hide the arrow 

        fightButton.addEventListener("click", function (evt) {
            launch_cardgame("granny");
            arrow.style.display = "block"; // show arrow again after fight
            gameObject.removeChild(fightButton);
            document.querySelector("#granny-dialog").innerHTML = "<p>Whatever...</p>";
        })
    }
    
}

function ukko_dialog (evt) {

    const dialog_box = document.createElement("div");
    dialog_box.id = "dialog-box"
    const dialog1 = document.createElement("button");
    const dialog2 = document.createElement("button");
    dialog1.className = "dialog";
    dialog2.className = "dialog";
    dialog1.textContent = "Ask about missing boot"
    dialog2.textContent = "Fight!"
    dialog_box.append(dialog1, dialog2);
    main.append(dialog_box);
    const answer1 = document.createElement("p")

    dialog1.addEventListener("click", function (evt){ // dialog button, content and action changes after first click
        if (dialog1.textContent == "Ask about missing boot") { 
            answer1.className = "answer";
            answer1.textContent = "I drop my box with blueberries into the lake and my boot got stuck in the mud!";
            main.appendChild(answer1);
            if (has_boot) { // if player picked boot from previos level
                dialog1.textContent = "Give the boot back";
            } else {
                dialog1.remove(); // no futher dialog without boot
            }
        } else if (dialog1.textContent == "Give the boot back") {
            const answer1 = document.querySelector(".answer");
            const ukko_image = document.querySelector("#ukko img");
            ukko_image.src = "/static/image/levels/level4/ukko2.png";
            answer1.textContent = "Thanks";
            document.querySelector("#inventory-boot").remove(); // remove the boot from inventory
            has_boot = false;
            dialog1.remove();
            }
    })

    dialog2.addEventListener("click", function (evt){ // fight
        launch_cardgame("ukko");
        answer1.remove(); // remove all the dialog opetions and answer after fight
        dialog1.remove();
    })
}

function check_basket_status () {

    console.log("basket amount:", basket_amount);
    if (basket_amount == 0) {
        return "/static/image/levels/common/basket_empty.png";  
    } else if (basket_amount > 0 && basket_amount < 4) {
        return "/static/image/levels/common/basket_some.png";
    } else if (basket_amount > 3 && basket_amount < 7) {
        return "/static/image/levels/common/basket_medium.png";
    } else if (basket_amount > 6 && basket_amount < 10) {
        return "/static/image/levels/common/basket_almost_full.png";
    } else if (basket_amount >= 10) {
        return "/static/image/levels/common/basket_full.png";
    }
}

function add_to_the_basket (amount) {

    // creates info about getting berries
    const textbox = document.createElement("div");
    textbox.id = "berries-textbox"
    const text = document.createElement("p");
    text.innerText = `You got ${amount}l of berries`
    textbox.appendChild(text);
    berry_message_container.appendChild(textbox);
    setTimeout(() => {  
        berry_message_container.removeChild(textbox);   
    }, 2000);

    basket_amount += amount;

    // updates the basket art
    const berry_basket = document.querySelector("#berry-basket img");
        berry_basket.src = check_basket_status();
};

function remove_from_the_basket (amount) { 
    const textbox = document.createElement("div");
    textbox.id = "berries-textbox"
    const text = document.createElement("p");

    const berry_basket = document.querySelector("#berry-basket img");
        if (basket_amount - amount < 0) {
            basket_amount = 0;
            text.innerText = `You have now 0 berries`
        } else {
            basket_amount -= amount;
            text.innerText = `You lost ${amount}l of berries`
        };

    textbox.appendChild(text);
    berry_message_container.appendChild(textbox);
    setTimeout(() => {  
        berry_message_container.removeChild(textbox);   
    }, 2000);
    berry_basket.src = check_basket_status();
}

function launch_cardgame(enemy) {
    main.style.display = "none"; // hides the level
    berry_message_container.style.display = "none"; // hides the berry messages
    cardgame.style.display = "flex"; // shows the cardgame
    startCardGame(enemy);  
}
 // this should be used for returning from cardgame to the levels
function cardgame_finished(berrie_amount) {
    console.log("berrie amount from cardgame", berrie_amount)
    cardgame.style.display = "none"; // hides the cardgame
    main.style.display = "flex"; // shows the level
    berry_message_container.style.display = "flex"; // shoes the berry messages
    if (berrie_amount > -1) {
        if (berrie_amount != 0) { // some cases like fighting the grandma, player dont get berries when winning
            add_to_the_basket(berrie_amount);
        }
    } else {
        remove_from_the_basket(berrie_amount * -1); //make it positive
    }
}

async function finish_the_game() {
    const response = await fetch("/api/score", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ berries: basket_amount })
    });
    const data = await response.json();

    window.location.href = data.redirect;
}


loadlevel(currentLevel);
