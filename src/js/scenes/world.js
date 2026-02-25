class World extends Phaser.Scene {
    constructor() {
        super({
            key: 'World',
            backgroundColor: '#000000'
        });

        this.player = null;
        this.boss = null;
        this.secretary = null;
        this.keyObjects = null;
        this.promptText = null;
        this.dialogueBox = null;
        this.dialogueText = null;
        this.cursors = null;
        this.isDialogueActive = false;
        this.canInteract = false;
        this.currentAnim = '';
        this.isMoving = false;
        this.tileSize = 32;
        this.eKey = null;
        this.speed = 150;

        this.currentDialogue = 0;

        this.tutorialDialog = [
            "SECRETÁRIA: Bom dia! Você deve ser a nova estagiária, certo? Seja bem-vinda à Climb.exe!",
            "ESTAGIÁRIA: Sim, sou eu! Estou animada para começar.",
            "SECRETÁRIA: Ótimo! Antes de liberar sua entrada no sistema de alocação, nosso sistema precisa validar alguns conhecimentos básicos.",
            "SECRETÁRIA: É um procedimento padrão.",
            "SECRETÁRIA: Resolva este desafio sobre tipos de IA e sua credencial de acesso será autorizada. Preparada?"
        ];

    }

    preload() {
        // Carregamento das sprites e do JSON (feito via Tiled) do mapa
        this.load.tilemapTiledJSON('tutorial', 'assets/mapas/tutorial/tutorial.json');
        this.load.spritesheet('player', 'assets/sprites/female_character.png', {
            frameWidth: 32,
            frameHeight: 48
        });
        this.load.spritesheet('boss', 'assets/sprites/officesprites/WorkerSheetBrownWhite.png', {
            frameWidth: 16,
            frameHeight: 16
        });
        this.load.spritesheet('secretary', 'assets/sprites/secretary_character.png', {
            frameWidth: 32,
            frameHeight: 48
        });

        // Carregando tiles
        this.load.image('modern-edits-a5', 'assets/mapas/tutorial/modern-edits-a5.png');
        this.load.image('INTERIOR MODERNO B', 'assets/mapas/tutorial/INTERIOR MODERNO B.png');
        this.load.image('modern-edits-b', 'assets/mapas/tutorial/modern-edits-b.png');
        this.load.image('tilesets_modern___mack_by_milkian_dbz1aoz', 'assets/mapas/tutorial/tilesets_modern___mack_by_milkian_dbz1aoz.png');
        this.load.image('INTERIOR MODERNO C', 'assets/mapas/tutorial/INTERIOR MODERNO C.png');
        this.load.image('tilesets_fsm_rm2k3_para_vx_ace__set_escritorio_by_milkian_darwtlj', 'assets/mapas/tutorial/tilesets_fsm_rm2k3_para_vx_ace__set_escritorio_by_milkian_darwtlj.png');
        this.load.image('WorkerSheetBrownWhite', 'assets/sprites/officesprites/WorkerSheetBrownWhite.png');
        this.load.image('Interiors_free_32x32', 'assets/mapas/tutorial/Interiors_free_32x32.png');
        this.load.image('Room_Builder_free_32x32', 'assets/mapas/tutorial/Room_Builder_free_32x32.png');
    }

    create() {
        // Carregando Tile Map (background)
        const map = this.make.tilemap({ key: 'tutorial', width: 1536, height: 2560 });

        // Conecta automaticamente todos tilesets do JSON
        const tilesets = map.tilesets.map(ts => map.addTilesetImage(ts.name, ts.name));

        // Criar as camadas (nomes iguais aos do Tiled)
        const floorLayer = map.createLayer('floor', tilesets, 0, 0);
        const wallLayer = map.createLayer('wall', tilesets, 0, 0);
        const wallDecoLayer = map.createLayer('wall_deco', tilesets, 0, 0);
        const doorLayer = map.createLayer('door', tilesets, 0, 0);
        const decoLayer = map.createLayer('deco', tilesets, 0, 0);
        const decoObjLayer = map.createLayer('deco_objects', tilesets, 0, 0);
        const topWallLayer = map.createLayer('topwall', tilesets, 0, 0);

        // Criar player
        this.player = this.physics.add.sprite(768, 1900, 'player');
        this.player.body.setSize(19, 32);
        this.player.body.setOffset(6, 16);

        // Criar NPC "Chefe"
        this.boss = this.physics.add.sprite(1010, 620, 'boss').setScale(2);

        // Cria NPC secretária
        this.secretary = this.physics.add.sprite(1200, 1370, 'secretary');

        // Criar caixa de texto
        this.promptText = this.add.text(
            450, 400, '',
            { 
                fontSize: '14px', 
                backgroundColor: '#333', 
                padding: { x: 8, y: 4 },
                color: '#fff'
            }
        ).setOrigin(0.5).setVisible(false).setScrollFactor(0).setDepth(100);

        this.dialogueBox = this.add.rectangle(
            450, 410, 220, 100, 0x000000, 0.9
        ).setVisible(false).setScrollFactor(0).setDepth(100);

        this.dialogueText = this.add.text(
            350, 370, '', 
            { 
                fontSize: '13px', 
                color: '#fff', 
                wordWrap: { width: 210 } 
            }
        ).setVisible(false).setScrollFactor(0).setDepth(100);

        // Ativar colisão do player
        this.player.setCollideWorldBounds(true);

        // Variáveis que guardam os objetos que representam as teclas usadas no jogo
        this.eKey = this.input.keyboard.addKey('E');
        this.keyObjects = this.input.keyboard.addKeys({
            W: "W",
            A: "A",
            S: "S",
            D: "D",
            interact: "E"
        })

        // Animações
        this.anims.create({
            key: 'idle',
            frames: this.anims.generateFrameNumbers('player', { start: 0, end: 1 }),
            frameRate: 2,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-lateral',
            frames: this.anims.generateFrameNumbers('player', { frames: [6, 7, 8, 7]}),
            frameRate: 5,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-up',
            frames: this.anims.generateFrameNumbers('player', { frames: [9, 10, 11, 10]}),
            frameRate: 5,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-down',
            frames: this.anims.generateFrameNumbers('player', { frames: [0, 1, 2, 1]}),
            frameRate: 5,
            repeat: -1
        });

        this.anims.create({
            key: 'idle-boss',
            frames: this.anims.generateFrameNumbers('boss', {start: 0, end: 3}),
            frameRate: 3,
            repeat: -1
        })

        // Rodar a animação do boss infinitamente
        this.boss.anims.play('idle-boss');

        // Colisão de cada camada sendo definida exlcuindo apenas os blocos vazios do colisor
        wallLayer.setCollisionByExclusion([-1]);
        doorLayer.setCollisionByExclusion([-1]);
        decoLayer.setCollisionByExclusion([-1]);
        this.physics.add.collider(this.player, wallLayer);
        this.physics.add.collider(this.player, doorLayer);
        this.physics.add.collider(this.player, decoLayer);

        // Altura das camadas e objetos
        floorLayer.setDepth(0);
        wallLayer.setDepth(10);
        wallDecoLayer.setDepth(20);
        doorLayer.setDepth(30);
        decoLayer.setDepth(40);
        decoObjLayer.setDepth(50);
        this.player.setDepth(55);
        this.boss.setDepth(55);
        topWallLayer.setDepth(65);

        // Configuração das barreiras do mundo
        this.physics.world.setBounds(0, 0, 1536, 2560);

        // Configuração da câmera
        this.cameras.main.setBounds(0, 0, 1536, 2560);
        this.cameras.main.startFollow(this.player);
        this.cameras.main.setZoom(1)
    }

    update() {
        // Interação com NPC's (chefe e secretária)
        let distanceBoss = Phaser.Math.Distance.Between(
            this.player.x, this.player.y,
            this.boss.x, this.boss.y
        );
        let distanceSecretary = Phaser.Math.Distance.Between(
            this.player.x, this.player.y,
            this.secretary.x, this.secretary.y
        );

        if (distanceBoss <= 100 && this.currentDialogue == 0) {
            if (this.isDialogueActive) {
                this.speed = 0;
            
                if (Phaser.Input.Keyboard.JustDown(this.eKey)) {
                    this.closeDialogue();
                }
                return;
            } else {
                this.promptText.setText('[E] Fale com o Chefe');
                this.promptText.setVisible(true);
                this.speed = 150;
            }
            if (Phaser.Input.Keyboard.JustDown(this.eKey)) {
                this.openTextBox('Olá! Eu sou uma prova de conceito');
            }

        } else if (distanceSecretary <= 100) {        
            if (this.isDialogueActive) {
                this.speed = 0;
            } else {
                this.promptText.setText('[E] Fale com a secretária');
                this.promptText.setVisible(true);
                this.speed = 150;
            }

            if (Phaser.Input.Keyboard.JustDown(this.eKey)) {
                if (this.currentDialogue > 4) {
                    this.closeDialogue();
                    this.currentDialogue = 0;
                } else {
                    this.openTextBox(this.tutorialDialog[this.currentDialogue]);
                    this.currentDialogue++;
                }
            } 

        } else {
            //this.canInteract = false;
            this.promptText.setVisible(false);
        }

        this.animatePlayer();
        this.movePlayer(this.speed);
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

    openTextBox(dialog) {
        this.isDialogueActive = true;
        
        this.promptText.setVisible(false);
        this.dialogueBox.setVisible(true);
        this.dialogueText.setVisible(true);
        this.dialogueText.setText(dialog);
    }

    closeDialogue() {
        this.isDialogueActive = false;

        this.dialogueBox.setVisible(false);
        this.dialogueText.setVisible(false);
    }

    movePlayer(speed) {
        // Lógica da movimentação do player
        this.player.setVelocity(0);

        if (this.keyObjects.A.isDown) {
            this.player.setVelocityX(-speed);
        }
        if (this.keyObjects.D.isDown) {
            this.player.setVelocityX(speed);
        }
        if (this.keyObjects.W.isDown) {
            this.player.setVelocityY(-speed);
        }
        if (this.keyObjects.S.isDown) {
            this.player.setVelocityY(speed);
        }
    }

    animatePlayer() {
        // Lógica de animação de caminhar

        if (this.keyObjects.A.isDown) {
            this.player.setFlip(true, false);
            this.playAnim("walk-lateral");
        } else if (this.keyObjects.D.isDown) {
            this.player.setFlip(false, false);
            this.playAnim('walk-lateral');
        } else if (this.keyObjects.W.isDown) {
            this.playAnim('walk-up');
        } else if (this.keyObjects.S.isDown) {
            this.playAnim('walk-down')
        } else {
            this.playAnim('idle')
        }
    }
}

export default World;