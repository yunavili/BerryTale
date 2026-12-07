"use strict";

// elements that every level uses
const commonElements = [
    {
        id: "sun",
        image: "/static/image/levels/common/sun.png",
        alt: "sun"
    },
    {
        id: "arrow",
        image: "/static/image/levels/common/arrow.png",
        alt: "arrow",
        action: "arrow"
    },
    {
        id: "berry-basket",
        image: "/static/image/levels/common/basket_empty.png",
        alt: "berry-basket"
    },
    {
        id: "inventory-boot", // showing if player has boot in the inventor
        image: "/static/image/levels/level3/boot.png",
        alt: "boot in inventory",
    }
];

// level specific elements
const levels = {
    1: {
        background: "/static/image/levels/level1/level1_background.jpg",
        elements: [
            {
                id: "normal-bush1",
                className: "bushes",
                image: "/static/image/levels/common/bush1.png", // default image
                emptyImage: "/static/image/levels/common/bush1_empty.png", // image after click
                alt: "bush",    
                action: "empty"
            },
            {
                id: "normal-bush2",
                className: "bushes",
                image: "/static/image/levels/common/bush2.png",
                emptyImage: "/static/image/levels/common/bush2_empty.png",
                alt: "bush",
                action: "empty"
            },
            {
                id: "bear-bush",
                className: "bushes",
                image: "/static/image/levels/common/bush3.png",
                emptyImage: "/static/image/levels/common/bush3_empty.png",
                bearImage: "/static/image/levels/level1/bear.png",
                alt: "suspicious bush",
                action: "bear"
            }
        ]
    },

    2: {
        background: "/static/image/levels/level2/level2_background.png",
        elements: [
            {
                id: "river-bush1",
                className: "bushes",
                image: "/static/image/levels/common/bush1.png", // default image
                emptyImage: "/static/image/levels/common/bush1_empty.png", // image after click
                alt: "bush",    
                action: "joki"
                },
            {
                id: "river-bush2",
                className: "bushes",
                image: "/static/image/levels/common/bush2.png", // default image
                emptyImage: "/static/image/levels/common/bush2_empty.png", // image after click
                alt: "bush",    
                action: "joki"
                },
            {
                id: "river-bush3",
                className: "bushes",
                image: "/static/image/levels/common/bush3.png",
                emptyImage: "/static/image/levels/common/bush3_empty.png",
                alt: "bush",
                action: "empty"
            },
        ]      
    },
    3: {
        background: "/static/image/levels/level3/level3_background.png",
        elements: [
            {
                id: "box",
                image: "/static/image/levels/level3/box.png",
                alt: "box",
                action: "box"
            },
            {
                id: "boot",
                image: "/static/image/levels/level3/boot.png",
                alt: "boot",
                action: "boot"
            }
        ]
    },

    4: {
        background: "/static/image/levels/level4/level4_background.png",
        elements: [
            {
                id: "normal-bush4",
                className: "bushes",
                image: "/static/image/levels/common/bush1.png", // default image
                emptyImage: "/static/image/levels/common/bush1_empty.png", // image after click
                alt: "bush",    
                action: "empty"
            },
            {
                id: "ukko",
                image: "/static/image/levels/level4/ukko1.png",
                image2: "/static/image/levels/level4/ukko2.png",
                alt: "old guy",
                action: "ukko",
            },
        ]
    },
    
    5: {
        
        background: "/static/image/levels/level5/level5_background.png",
        elements: [
            {
                id: "granny-dialog",
                text: "Hey child! Who allowed you to gather blueberries here?!",
                text2: "What jokaisenoikeus? There wasn't things like that in my time. I'm calling the police",
                action: "granny"
            }
       ]
    }
};