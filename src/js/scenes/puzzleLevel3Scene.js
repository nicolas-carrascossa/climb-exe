class PuzzleLevel3Scene extends Phaser.Scene {
    constructor() {
        super({ key: 'PuzzleLevel3Scene' });
    }

    init(data) {
        this.onEnd  = data.onEnd || null;
        this.CX     = 450;
        this.CY     = 250;
        this.level  = 0;
        this.situationText = null;
        this.npc    = data.npc || null;
        this.dados  = data.dados;

        this.HUD = {
            fontSize: '20px',
            fontFamily: '"Rajdhani", sans-serif',
            fontStyle: 'bold',
            fill: '#ffffff',
            stroke: '#1a0033',
            strokeThickness: 5,
            shadow: { offsetX: 0, offsetY: 0, color: '#6e6bc66a', blur: 10, fill: true }
        };
        this.HUD_SM = { ...this.HUD, fontSize: '15px' };
        this.HUD_LG = { ...this.HUD, fontSize: '26px' };
        this.acceleration = 100;
        this.time = 0;
        this.greenCrate = null;
        this.startTime = 0;
        this.start = false;
        this.velocity = 0;
    }

    preload() {
        this.load.tilemapTiledJSON('Puzzle3', './assets/mapas/puzzle3/puzzle3Map.json');

        this.load.image('factoryTiles',  './assets/mapas/puzzle3/factoryTiles.png');
        this.load.image('monitorTiles',  './assets/mapas/puzzle3/monitorTiles.png');

        this.load.image('greenCrate', './assets/mapas/puzzle3/greenCrate.png');
        this.load.image('yellowCrate', './assets/mapas/puzzle3/yellowCrate.png');
        this.load.image('redCrate', './assets/mapas/puzzle3/redCrate.png');
    }

    create() {
        console.log('Dados recebidos em PuzzleLevel3Scene:', this.dados);

        const map = this.make.tilemap({ key: 'Puzzle3' });

        // Names must match the (now fixed) dataPuzzle.json tileset names
        const tilesets = [
            map.addTilesetImage('factoryTiles',  'factoryTiles'),
            map.addTilesetImage('monitorTiles',  'monitorTiles'),
        ];

        // Tile layers — bg underneath, path on top
        const bgLayer   = map.createLayer('bgLayer',   tilesets, 0, 0).setDepth(0);
        const pathLayer = map.createLayer('pathLayer', tilesets, 0, 0).setDepth(1);
        const dropLayer = map.createLayer('dropLayer', tilesets, 0, 0).setDepth(2)

        // 'monitors' is an object layer (objectgroup), not a tile layer
        const monitorsLayer = map.getObjectLayer('monitors');
        if (monitorsLayer) {
            monitorsLayer.objects.forEach(obj => {
                this.add.text(obj.x, obj.y, obj.name, this.HUD_SM)
                    .setOrigin(0, 1) // Tiled y is bottom-left of object
                    .setDepth(2);
            });
        }

        // Camera bounded to full map size
        this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

        let puzzleTittle = this.add.text(this.CX, this.CY, 'Puzzle 3: Filtragem de Dados', this.HUD_LG)
            .setOrigin(0.5)
            .setDepth(10);

            let overlay = this.add.rectangle(0, 0, 900, 500, 0x000000, 0.88).setOrigin(0).setDepth(3);

            const btn = this.add.rectangle(450, 300, 200, 50, 0x4a00e0)
                .setInteractive()
                .setDepth(4); // must be above overlay (depth 3)

            const label = this.add.text(450, 300, 'Start', this.HUD)
                .setOrigin(0.5)
                .setDepth(5); // must be above button

            // Hover effects
            btn.on('pointerover',  () => btn.setFillStyle(0x7b2ff7));
            btn.on('pointerout',   () => btn.setFillStyle(0x4a00e0));
            btn.on('pointerdown',  () => btn.setFillStyle(0x2a0080));
            btn.on('pointerup',    () => {
                btn.setFillStyle(0x4a00e0);
                // your action here
                overlay.destroy();
                btn.destroy();
                label.destroy();
                puzzleTittle.destroy();
                
                this.greenCrate = this.add.image(450, 40, 'greenCrate');
                this.greenCrate.setScale(0.5).setDepth(5);
                const yellowCrate = this.add.image(450, 40, 'yellowCrate').setScale(0.5).setDepth(5);
                const redCrate = this.add.image(450, 40, 'redCrate').setScale(0.5).setDepth(5);
                this.startTime = this.game.loop.delta;
                this.start = true;
            });

    }

    update() {
        // s = s0 + vt + ½at²
        if (!this.start) return;
        this.time += this.game.loop.delta/1000;
        const s = 40 + (this.velocity * this.time) + (0.5 * this.acceleration * (this.time * this.time));
        console.log(s)
        this.greenCrate.y = s;
    }

    renderPosition(box) {
        this.time += this.game.loop.delta/1000;
        const s = 40 + (box.velocity * this.time) + (0.5 * this.acceleration * (this.time * this.time));
        console.log(s)
        box.y = s;
    }
}

export default PuzzleLevel3Scene;
