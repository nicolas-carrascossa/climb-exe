import Puzzle1Scene from "./scenes/puzzle1Scene.js";
import World from "./scenes/world.js";
import Start from "./scenes/start.js";
import DialogScene from "./DialogueScene.js";
import Options from "./scenes/options.js";   
import Context from "./scenes/context.js";   

// Configuração da tela de start
// const startContainer = document.querySelector('#start-container');
// const startButton = document.querySelector("#start-button");
let play = true;
// startButton.addEventListener('click', ()=>{
//     startContainer.style.display = 'none';
//     play = true;
// })

// Configuração e criação do cenário do Phaser
const config = {
    type: Phaser.AUTO,
    width: 900,
    height: 500,
    transparent: true,
    backgroundColor: 0x000000,
    physics: {
        default: 'arcade',
        arcade: { debug: false }
    },
    parent: "game",
    dom: {
        createContainer: true
    },
    scene: [Start, Options, Context, World, DialogScene, Puzzle1Scene]
};

const game = new Phaser.Game(config);

game.registry.set('started', false);




