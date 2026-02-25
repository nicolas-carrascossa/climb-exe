class World extends Phaser.Scene {
    constructor() {
        super({
            key: 'World',
            backgroundColor: '#000000'
        });

        this.player      = null;
        this.npc         = null;
        this.keyObjects  = null;
        this.currentAnim = '';
        this.tileSize    = 32;
        this.keyE        = null;
        this.secretariaFalas   = [];
        this.doors = [];
    }

    preload() {
        this.load.tilemapTiledJSON('tutorial', 'assets/mapas/tutorial/tutorial.json');

        this.load.spritesheet('player', 'assets/sprites/female_character.png', {
            frameWidth: 32,
            frameHeight: 48
        });

        this.load.spritesheet('boss', 'assets/sprites/officesprites/WorkerSheetBrownWhite.png', { //mudar e ajustar para sprite da secretaria
            frameWidth: 32,
            frameHeight: 32
        });

        this.load.image('modern-edits-a5', 'assets/mapas/tutorial/modern-edits-a5.png');
        this.load.image('INTERIOR MODERNO B', 'assets/mapas/tutorial/INTERIOR MODERNO B.png');
        this.load.image('modern-edits-b', 'assets/mapas/tutorial/modern-edits-b.png');
        this.load.image('tilesets_modern___mack_by_milkian_dbz1aoz', 'assets/mapas/tutorial/tilesets_modern___mack_by_milkian_dbz1aoz.png');
        this.load.image('INTERIOR MODERNO C', 'assets/mapas/tutorial/INTERIOR MODERNO C.png');
        this.load.image('tilesets_fsm_rm2k3_para_vx_ace__set_escritorio_by_milkian_darwtlj', 'assets/mapas/tutorial/tilesets_fsm_rm2k3_para_vx_ace__set_escritorio_by_milkian_darwtlj.png');
        this.load.image('Interiors_free_32x32', 'assets/mapas/tutorial/Interiors_free_32x32.png');
        this.load.image('Room_Builder_free_32x32', 'assets/mapas/tutorial/Room_Builder_free_32x32.png');
        this.load.spritesheet('glass_door', 'assets/sprites/door.png', {
            frameWidth: 64,
            frameHeight: 64
        });
    }

    create() {
        // ── Mapa ─────────────────────────────────────
        const map = this.make.tilemap({ key: 'tutorial', width: 1536, height: 2560 });
        const tilesets = map.tilesets.map(ts => map.addTilesetImage(ts.name, ts.name));

        const floorLayer    = map.createLayer('floor', tilesets, 0, 0);
        const wallLayer     = map.createLayer('wall', tilesets, 0, 0);
        const wallDecoLayer = map.createLayer('wall_deco', tilesets, 0, 0);
        const decoLayer     = map.createLayer('deco', tilesets, 0, 0);
        const decoObjLayer  = map.createLayer('deco_objects', tilesets, 0, 0);
        const topWallLayer  = map.createLayer('topwall', tilesets, 0, 0);
        const doorObjectLayer = map.createLayer('door', tilesets, 0, 0);


        // ── Diálogos do boss ──────────────────────────
        this.secretariaFalas = [
            { speaker: 'SECRETÁRIA',    type: 'secretaria',   text: 'Bem-vindo ao escritório.\nVocê é o novo contratado?' },
            { speaker: 'SECRETÁRIA',    type: 'secretaria',   text: 'Qual é o seu nome?' },
            { speaker: 'PLAYER',  type: 'input',  text: '' },
            { speaker: 'SECRETÁRIA',    type: 'secretaria',   text: 'Certo, {NAME}.\nEspero que esteja pronto para trabalhar.' },
            { speaker: '{NAME}',  type: 'player', text: 'Estou pronto!' },
        ];

        // ── Player ────────────────────────────────────
        this.player = this.physics.add.sprite(768, 1900, 'player');
        this.player.body.setSize(19, 32);
        this.player.body.setOffset(6, 16);
        this.player.setCollideWorldBounds(true);

        this.anims.create({
            key: 'open_door',
            frames: this.anims.generateFrameNumbers('glass_door', { start: 0, end: 6 }),
            frameRate: 10,
            repeat: 0
        });

        const doorObjects = map.createFromObjects('door', { key: 'glass_door' });
        this.doors = doorObjects; // Armazena as portas para referência futura
        doorObjects.forEach(door => { // Propriedade personalizada para bloquear a porta
            this.physics.add.existing(door, true);
            door.body.setSize(64, 64);
            door.setScale(1.8, 2.2);
            door.y -= 4; // Ajusta a posição para centralizar o sprite
            door.setDepth(100);
            door.opened = false;
            door.block = door.getData('block');
            const batenteEsquerdo = this.add.zone(door.x - 22, door.y+4, 20, 64);
            this.physics.add.existing(batenteEsquerdo, true);
            this.physics.add.collider(this.player, batenteEsquerdo);
            
            // Cria zona para o batente DIREITO
            const batenteDireito = this.add.zone(door.x + 22, door.y+4, 20, 64);
            this.physics.add.existing(batenteDireito, true);
            this.physics.add.collider(this.player, batenteDireito); // true = pixel perfect
            this.physics.add.collider(this.player, door, null, 
                // Esta callback verifica pixel por pixel
                (obj1, obj2) => {
                    if (!door.opened && !door.block) {
                        door.anims.play('open_door', true);
                        door.once('animationcomplete', () => {
                            door.opened = true;
                        })
                    }
                    return !door.opened; // Se a porta estiver aberta, permite passagem
                }
            );
        })

        
        this.anims.create({
            key: 'open_door',
            frames: this.anims.generateFrameNumbers('glass_door', { start: 0, end: 6 }),
            frameRate: 10,
            repeat: 0
        });

        const doorObjects = map.createFromObjects('door', { key: 'glass_door' });
        this.doors = doorObjects; // Armazena as portas para referência futura
        doorObjects.forEach(door => { // Propriedade personalizada para bloquear a porta
            this.physics.add.existing(door, true);
            door.body.setSize(64, 64);
            door.setScale(1.8, 2.2);
            door.y -= 4; // Ajusta a posição para centralizar o sprite
            door.setDepth(100);
            door.opened = false;
            door.block = door.getData('block');
            const batenteEsquerdo = this.add.zone(door.x - 22, door.y+4, 20, 64);
            this.physics.add.existing(batenteEsquerdo, true);
            this.physics.add.collider(this.player, batenteEsquerdo);
            
            // Cria zona para o batente DIREITO
            const batenteDireito = this.add.zone(door.x + 22, door.y+4, 20, 64);
            this.physics.add.existing(batenteDireito, true);
            this.physics.add.collider(this.player, batenteDireito); // true = pixel perfect
            this.physics.add.collider(this.player, door, null, 
                // Esta callback verifica pixel por pixel
                (obj1, obj2) => {
                    if (!door.opened && !door.block) {
                        door.anims.play('open_door', true);
                        door.once('animationcomplete', () => {
                            door.opened = true;
                        })
                    }
                    return !door.opened; // Se a porta estiver aberta, permite passagem
                }
            );
        })

        // ── Secretaria NPC ──────────────────────────────────
        this.npc = this.physics.add.sprite(1009, 616, 'secretaria');
        this.npc.setImmovable(true);
        this.npc.body.allowGravity = false;
        this.npc.body.setSize(20, 28); // ajustar 
        this.npc.body.setOffset(6, 4); // ajustar

        // ── Teclas ────────────────────────────────────
        this.keyE = this.input.keyboard.addKey('E');
        this.keyObjects = this.input.keyboard.addKeys({ W: 'W', A: 'A', S: 'S', D: 'D' });

        // ── Animações do player ───────────────────────
        this.anims.create({
            key: 'walk-lateral',
            frames: this.anims.generateFrameNumbers('player', { frames: [6, 7, 8, 7] }),
            frameRate: 5,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-up',
            frames: this.anims.generateFrameNumbers('player', { frames: [9, 10, 11, 10] }),
            frameRate: 5,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-down',
            frames: this.anims.generateFrameNumbers('player', { frames: [0, 1, 2, 1] }),
            frameRate: 5,
            repeat: -1
        });

        // ── Animação idle do boss ───────────────────── MUDAR PARA ANIMACOES DA SECRETARIA
        //this.anims.create({
            //key: 'idle-boss',
            //frames: this.anims.generateFrameNumbers('boss', { start: 0, end: 3 }),
            //frameRate: 3,
            //repeat: -1
        //});
        //this.npc.anims.play('idle-boss');

        // ── Colisões ──────────────────────────────────
        wallLayer.setCollisionByExclusion([-1]);
        decoLayer.setCollisionByExclusion([-1]);
        this.physics.add.collider(this.player, wallLayer);
        this.physics.add.collider(this.player, decoLayer);
        this.physics.add.collider(this.player, this.npc);

        // ── Profundidade das camadas ──────────────────
        floorLayer.setDepth(0);
        wallLayer.setDepth(10);
        wallDecoLayer.setDepth(20);
        decoLayer.setDepth(40);
        decoObjLayer.setDepth(50);
        this.player.setDepth(55);
        this.npc.setDepth(55);
        topWallLayer.setDepth(65);

        // ── Mundo e câmera ────────────────────────────
        this.physics.world.setBounds(0, 0, 1536, 2560);
        this.cameras.main.setBounds(0, 0, 1536, 2560);
        this.cameras.main.startFollow(this.player);
        this.cameras.main.setZoom(1);
    }

    update() {
        const speed = 150;
        this.player.setVelocity(0);

        // ── Movimento e animação ──────────────────────
        if (this.keyObjects.A.isDown) {
            this.player.setFlip(true, false);
            this.playAnim('walk-lateral');
        } else if (this.keyObjects.D.isDown) {
            this.player.setFlip(false, false);
            this.playAnim('walk-lateral');
        } else if (this.keyObjects.W.isDown) {
            this.playAnim('walk-up');
        } else if (this.keyObjects.S.isDown) {
            this.playAnim('walk-down');
        } else {
            this.playAnim('idle');
        }

        if (this.keyObjects.A.isDown) this.player.setVelocityX(-speed);
        if (this.keyObjects.D.isDown) this.player.setVelocityX(speed);
        if (this.keyObjects.W.isDown) this.player.setVelocityY(-speed);
        if (this.keyObjects.S.isDown) this.player.setVelocityY(speed);

        // ── Interação com a secretaria ──────────────────────
        const distancia = Phaser.Math.Distance.Between(
            this.player.x, this.player.y,
            this.npc.x,    this.npc.y
        );

        if (distancia < 80 && Phaser.Input.Keyboard.JustDown(this.keyE)) {
            this._abrirDialogo(this.secretariaFalas);
        }

        document.title = `x: ${Math.floor(this.player.x)}  y: ${Math.floor(this.player.y)}`;
    }

    playAnim(key) {
        if (this.currentAnim !== key) {
            if (key === 'idle') {
                this.player.anims.stop();
                this.currentAnim = key;
                return;
            }
            this.player.anims.play(key, true);
            this.currentAnim = key;
        }
    }

    _abrirDialogo(falas) {
        if (this.scene.isActive('DialogScene')) return;

        this.player.setVelocity(0);
        this.scene.pause();

        this.scene.launch('DialogScene', {
            dialog: falas,
            onEnd: () => {
                this.scene.resume();
            }
        });
    }

    unlockDoor(door) {
        this.doors.forEach(d => {
            if (d.getData('name') === door) {
                d.block = false;
            }
        });
    }
}

export default World;