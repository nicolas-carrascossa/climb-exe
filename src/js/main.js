import Puzzle1Scene from "./scenes/puzzle1Scene.js";
import Puzzle2Scene from "./scenes/puzzle2Scene.js";
import Puzzle3Scene from "./scenes/puzzle3Scene.js";
import Puzzle4Scene from "./scenes/puzzle4Scene.js";
import World from "./scenes/world.js";
import Start from "./scenes/start.js";
import DialogScene from "./DialogueScene.js";
import Options from "./scenes/options.js";  
import PuzzleTeste from "./scenes/puzzleTeste.js";    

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
    scene: [PuzzleTeste, Start, Options, World, DialogScene, Puzzle1Scene, Puzzle2Scene, Puzzle3Scene, Puzzle4Scene]
};

const game = new Phaser.Game(config);

game.registry.set('started', false);




