import PuzzleLevel0Scene from "./scenes/puzzleLevel0Scene.js";
import PuzzleLevel1Scene from "./scenes/puzzleLevel1Scene.js";
import PuzzleLevel2Scene from "./scenes/puzzleLevel2Scene.js";
import World from "./scenes/world.js";
import Start from "./scenes/start.js";
import DialogScene from "./scenes/DialogueScene.js";
import Options from "./scenes/options.js";      
import CharacterScene from "./scenes/characterScene.js";
import Context from "./scenes/context.js";  
import PuzzleLevel3Scene from "./scenes/puzzleLevel3Scene.js";
import Credits from "./scenes/credits.js";
import Puzzle3TutorialScene from "./scenes/puzzle3TutorialScene.js";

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
    height: 510,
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
    scene: [Start, Credits, Options, World, DialogScene, PuzzleLevel0Scene, PuzzleLevel1Scene, CharacterScene, Context, PuzzleLevel3Scene, PuzzleLevel2Scene, Puzzle3TutorialScene]
};

const game = new Phaser.Game(config);

game.registry.set('started', false);






