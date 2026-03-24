// class PuzzleLevel3Scene extends Phaser.Scene {
//     constructor() {
//         super({ key: 'PuzzleLevel3Scene' });
//     }

//     init(data) {
//         this.onEnd  = data.onEnd || null;
//         this.CX     = 450;
//         this.CY     = 250;
//         this.level  = 0;
//         this.situationText = null;
//         this.npc    = data.npc || null;
//         this.dados  = data.dados;

//         this.HUD = {
//             fontSize: '20px',
//             fontFamily: '"Rajdhani", sans-serif',
//             fontStyle: 'bold',
//             fill: '#ffffff',
//             stroke: '#1a0033',
//             strokeThickness: 5,
//             shadow: { offsetX: 0, offsetY: 0, color: '#6e6bc66a', blur: 10, fill: true }
//         };
//         this.BOX_NAME = {
//             fontSize: '15px',
//             fontFamily: '"Rajdhani", sans-serif',
//             fontStyle: 'bold',
//             fill: '#ffffff',
//             stroke: '#1a0033',
//             strokeThickness: 5,
//             shadow: { offsetX: 0, offsetY: 0, color: '#6e6bc66a', blur: 10, fill: true }
//         }
//         this.HUD_SM = { ...this.HUD, fontSize: '15px' };
//         this.HUD_LG = { ...this.HUD, fontSize: '26px' };
//         this.acceleration = 2;
//         this.time = 0;
//         this.greenCrate = null;
//         this.startTime = 0;
//         this.start = false;
//         this.velocity = 0;
//         this.objects = [];
//         this.columns = [
//             {x: 0, y: 500 },
//             {x: 379, y: 500 },
//             {x: 758, y: 500 }
//         ]
//         this.shuffleData = []
//         this.index = 0;
//     }

//     preload() {
//         this.load.tilemapTiledJSON('Puzzle3', './assets/mapas/puzzle3/puzzle3Map.json');

//         this.load.image('factoryTiles',  './assets/mapas/puzzle3/factoryTiles.png');
//         this.load.image('monitorTiles',  './assets/mapas/puzzle3/monitorTiles.png');

//         this.load.image('greenCrate', './assets/mapas/puzzle3/greenCrate.png');
//         this.load.image('yellowCrate', './assets/mapas/puzzle3/yellowCrate.png');
//         this.load.image('redCrate', './assets/mapas/puzzle3/redCrate.png');
//     }

//     create() {
//         console.log('Dados recebidos em PuzzleLevel3Scene:', this.dados);

//         const map = this.make.tilemap({ key: 'Puzzle3' });

//         // Names must match the (now fixed) dataPuzzle.json tileset names
//         const tilesets = [
//             map.addTilesetImage('factoryTiles',  'factoryTiles'),
//             map.addTilesetImage('monitorTiles',  'monitorTiles'),
//         ];

//         // Tile layers — bg underneath, path on top
//         const bgLayer   = map.createLayer('bgLayer',   tilesets, 0, 0).setDepth(0).setScale(0.988);
//         const pathLayer = map.createLayer('pathLayer', tilesets, 0, 0).setDepth(1).setScale(0.988);
//         const dropLayer = map.createLayer('dropLayer', tilesets, 0, 0).setDepth(2).setScale(0.988)

//         // 'monitors' is an object layer (objectgroup), not a tile layer
//         const monitorsLayer = map.getObjectLayer('monitors');
//         if (monitorsLayer) {
//             monitorsLayer.objects.forEach(obj => {
//                 this.add.text(obj.x, obj.y, obj.name, this.HUD_SM)
//                     .setOrigin(0, 1) // Tiled y is bottom-left of object
//                     .setDepth(2);
//             });
//         }

//         // Camera bounded to full map size
//         // this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
//         // this.cameras.main.setZoom(0.9);

//         let puzzleTittle = this.add.text(this.CX, this.CY, 'Puzzle 3: Filtragem de Dados', this.HUD_LG)
//             .setOrigin(0.5)
//             .setDepth(10);

//             let overlay = this.add.rectangle(0, 0, 900, 500, 0x000000, 0.88).setOrigin(0).setDepth(3);

//             const btn = this.add.rectangle(450, 300, 200, 50, 0x4a00e0)
//                 .setInteractive()
//                 .setDepth(4); // must be above overlay (depth 3)

//             const label = this.add.text(450, 300, 'Start', this.HUD)
//                 .setOrigin(0.5)
//                 .setDepth(5); // must be above button

            

//             // Hover effects
//             btn.on('pointerover',  () => btn.setFillStyle(0x7b2ff7));
//             btn.on('pointerout',   () => btn.setFillStyle(0x4a00e0));
//             btn.on('pointerdown',  () => btn.setFillStyle(0x2a0080));
//             btn.on('pointerup',    () => {
//                 btn.setFillStyle(0x4a00e0);
//                 // your action here
//                 overlay.destroy();
//                 btn.destroy();
//                 label.destroy();
//                 puzzleTittle.destroy();
                
//                 // this.greenCrate = this.add.image(450, 40, 'greenCrate');
//                 // this.greenCrate.setScale(0.5).setDepth(5);
//                 // const yellowCrate = this.add.image(450, 40, 'yellowCrate').setScale(0.5).setDepth(5);
//                 // const redCrate = this.add.image(450, 40, 'redCrate').setScale(0.5).setDepth(5);
//                 // this.startTime = this.game.loop.delta;
//                 this.start = true;
//                 this.processData();
//             });
//     }

//     update() {
//         if (this.start) {
//             this.renderPosition(this.shuffleData[this.index])
//             this.processPosition(this.shuffleData[this.index])
//         }
//     }

//     processData(data) {
//         let box1Text = this.add.text(this.columns[0].x+64, 486, this.dados.classes[0], this.BOX_NAME).setOrigin(0.5).setDepth(5);
//         let box2Text = this.add.text(this.columns[1].x+64, 486, this.dados.classes[1], this.BOX_NAME).setOrigin(0.5).setDepth(5);
//         let box3Text = this.add.text(this.columns[2].x+64, 486, this.dados.classes[2], this.BOX_NAME).setOrigin(0.5).setDepth(5);

//         this.shuffleData = this.shuffleArray(this.dados.objs)
//         this.add.text(350, 40,`${this.shuffleData[this.index].pergunta}`, this.HUD_LG).setDepth(50)
//         this.shuffleData[this.index].obj = this.createObject(this.shuffleData[this.index].name, this.getRandomInt(0, 2))
//     }

//     getRandomInt(min, max) {
//         return Math.floor(Math.random() * (max - min + 1)) + min;
//     }

//     shuffleArray(array) {
//         const newArray = [...array]; // Cria cópia
//         for (let i = newArray.length - 1; i > 0; i--) {
//             const j = Math.floor(Math.random() * (i + 1));
//             [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
//         }
//         return newArray;
//     }

//     createObject(texture = "greenCrate", initial_column, right_column) {
//         const obj = this.add.image(this.columns[initial_column].x + 64, 40, texture).setScale(0.5).setDepth(5);
//         this.objects.push(obj);
//         obj.right_column = right_column;
//         obj.time = this.game.loop.delta/1000;
//         obj.velocity = 0;
        
//         return obj;
//     }

//     processPosition(obj) {
//         if (this.isInColumn(obj.right_column, obj)) {
//             console.log('Object in right column!');
//             obj.obj.destroy()
//             this.index += 1
//             this.createNextObject();
//         } else if (this.isInColumn(obj.mid_column, obj)) {
//             console.log('Objeto meio certo');
//             obj.obj.destroy()
//             this.index += 1
//             this.createNextObject();
//         } else if (this.isInColumn(obj.wrong_column, obj)) {
//             console.log('Objeto errado');
//             obj.obj.destroy()
//             this.index += 1
//             this.createNextObject();
//         }
//     }

//     createNextObject() {
//         console.log(this.shuffleData[this.index])
//         if (this.index < this.shuffleData.length) {
//             this.shuffleData[this.index].obj = this.createObject(
//                 this.shuffleData[this.index].texture, 
//                 this.getRandomInt(0, 2)
//             );
//         }
//     }

//     isInColumn(column, obj) {
        
//         const result = obj.x < this.columns[column].x + 128 && obj.x > this.columns[column].x && obj.y  > this.columns[column].y
//         if (result) {
//             console.log("True")
//         }
//         return result
//     }

//     removeObject(obj) {
//         obj.destroy();
//         this.objects = this.objects.filter(o => o !== obj);

//     }

//     renderPosition(box) {
//         box.obj.time += this.game.loop.delta/1000;
//         // console.log(box.time + "|" +box.velocity)
//         const s = 40 + (box.obj.velocity * box.obj.time) + (0.5 * this.acceleration * (box.obj.time * box.obj.time));
//         box.obj.velocity = box.obj.velocity + this.acceleration * box.obj.time
//         // console.log(s)
//         box.obj.y = s;
//     }
// }

// export default PuzzleLevel3Scene;
