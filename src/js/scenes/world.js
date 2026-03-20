class World extends Phaser.Scene {
  constructor() {
    super({
      key: "World",
      backgroundColor: "#000000",
    });

        this.player = null;
        this.npc = null;
        this.keyObjects = null;
        this.currentAnim = '';
        this.tileSize = 32;
        this.keyE = null;
        this.secretariaFalas = [];
        this.doors = [];
        this.interactionMensage = null;
        this.speed = 150;
        this.scorePainel = null;
        this.roles = ['Candidato', 'Estagiário', 'Analista', 'Gerente', 'Diretor'];
        this.rolesData = [];
        this.roles_score_thresholds = [0, 5, 60, 110, 160];
        this.npcs = null;
        this.speechs = null;

        // ── Física manual da animação de entrada ──────
        this.animating = true;   // true = animação rodando, bloqueia movimento do player
        this.velocity = 0;       // velocidade vertical atual (px/s), começa em 0
        this.acceleration = 800; // "gravidade" da queda (px/s²)
        this.velocityX = 200
    }

    preload() {
        this.load.tilemapTiledJSON('tutorial', 'assets/mapas/tutorial/tutorial.json');
        this.loadSpeechs().then(() => {
            console.log('Speechs carregados:', this.speechs);
        })
        this.loadRoles().then(() => {
            console.log('Roles carregados:', this.rolesData);
        })

        this.load.spritesheet('player', 'assets/sprites/female_character.png', {
            frameWidth: 32,
            frameHeight: 48
        });

        this.load.spritesheet('WorkerSheetBrownWhite', 'assets/sprites/officesprites/WorkerSheetBrownWhite.png', {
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
        this.load.image('bulb', 'assets/sprites/Bulb.png');
        this.load.spritesheet('glass_door', 'assets/sprites/door.png', {
            frameWidth: 64,
            frameHeight: 64
        });
        this.load.spritesheet('Secretaria', 'assets/sprites/npcs/secretary.png', {
            frameWidth: 32,
            frameHeight: 48
        });
        this.load.spritesheet('Luiz', 'assets/sprites/npcs/luiz.png', {
            frameWidth: 32,
            frameHeight: 48
        });
        this.load.spritesheet('Vitor', 'assets/sprites/npcs/vitor.png', {
            frameWidth: 32,
            frameHeight: 48
        });
        this.load.spritesheet('Leo', 'assets/sprites/npcs/mentor.png', {
            frameWidth: 32,
            frameHeight: 48
        });
        this.load.spritesheet('general', 'assets/sprites/npcs/general.png', {
            frameWidth: 32,
            frameHeight: 48
        });
        this.load.image('exclamation', 'assets/sprites/exclamation.png');
        this.load.image('dialogIcon', 'assets/sprites/dialogIcon.png');
        this.load.spritesheet('FemaleA', 'assets/sprites/femaleASpriteSheet.png', { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('FemaleB', 'assets/sprites/femaleBSpriteSheet.png', { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('MaleA',   'assets/sprites/maleASpriteSheet.png',   { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('MaleB',   'assets/sprites/maleBSpriteSheet.png',   { frameWidth: 32, frameHeight: 48 });

        this.load.spritesheet('exclamationG',   'assets/sprites/exclamationG.png',   { frameWidth: 1024, frameHeight: 1024 });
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
        // door e npcs são Object Layers — tratados com createFromObjects abaixo

        const cam = this.cameras.main;

        const pauseEffect = this.cameras.main.postFX.addPixelate(16);
        this.tweens.add({
            targets: pauseEffect,
            amount: { from: -1, to: 16 },
            duration: 1000,
            ease: 'Power2',
        });
        this.events.on('resume', () => {
            this.cameras.main.postFX.clear();
            const remsumeEffect = this.cameras.main.postFX.addPixelate(-1);
            this.tweens.add({
                targets: remsumeEffect,
                amount: { from: 16, to: -1},
                duration: 900,
                ease: 'Power2',
                onComplete: () => {
                    this.cameras.main.postFX.clear();
                }
            });
        })

        // Placar
        this.registry.set('role_index', 0);
        this.registry.set('score', 0);

        const fs = 32;
        const pad = { x: 14, y: 8 };
        const style = {
            fontSize: `${20}px`,
            fontFamily: '"Rajdhani", sans-serif',
            fontStyle: 'bold',
            fill: '#ffffff',
            stroke: '#1a0033',
            strokeThickness: 5,
            backgroundColor: '#34343400',
            padding: pad,
            shadow: { offsetX: 0, offsetY: 0, color: '#6e6bc66a', blur: 10, fill: true }
        };

        this.textCargo = this.add.text(5, 5,
            `Cargo :  ${this.roles[this.registry.get('role_index')]}`, style)
            .setScrollFactor(0).setDepth(100);

        const y2 = 5 + this.textCargo.height;
        this.textIntelecto = this.add.text(5, y2, `Intelecto`, {
            ...style, backgroundColor: '#00000000', padding: { x: pad.x, y: 0 }
        }).setScrollFactor(0).setDepth(100);

        this.bulbIcon = this.add.image(
            5 + this.textIntelecto.width,
            y2 + fs / 2.5,
            'bulb'
        ).setDisplaySize(fs, fs).setOrigin(0.35, 0.6)
        .setScrollFactor(0).setDepth(100);

        this.textScore = this.add.text(
            -8 + this.textIntelecto.width + fs + 4, y2,
            `:  ${this.registry.get('score')}`, {
            ...style, backgroundColor: '#00000000', padding: { x: 0, y: 0 }
        }).setScrollFactor(0).setDepth(100);

        this.registry.events.on('changedata-score', (parent, value) => {
            this.textScore.setText(`: ${value}`);
            this.textCargo.setText(`Cargo: ${this.roles[this.registry.get('role_index')]}`);
            if (value >= this.roles_score_thresholds[this.registry.get('role_index') + 1]) {
                this.registry.set('role_index', this.registry.get('role_index') + 1);
            }
        });
        this.registry.events.on('changedata-role_index', (parent, value) => {
            this.changeRoleAnim();
            this.textCargo.setText(`Cargo: ${this.roles[value]}`);
            this.textScore.setText(`: ${this.registry.get('score')}`);
            this.unlockDoor(value);
        });

        this.secretariaFalas = [
            { speaker: 'SECRETÁRIA',    type: 'secretaria',   text: 'Bom dia!\n Você deve ser o(a) novo(a) estagiário(a), certo? Seja bem-vindo(a) à Nexus Corp!' },
            { speaker: 'PLAYER',  type: 'player', text: 'Sim, sou eu!' },
            { speaker: 'SECRETÁRIA',    type: 'secretaria',   text: 'Qual é o seu nome?' },
            { speaker: 'PLAYER',  type: 'input',  text: '' },
            { speaker: 'SECRETÁRIA',    type: 'secretaria',   text: 'Certo, {NAME}.\nEspero que esteja pronto(a) para trabalhar.' },
            { speaker: '{NAME}',  type: 'player', text: 'Estou pronto(a)!' },
            { speaker: 'SECRETÁRIA',    type: 'secretaria',   text: 'Ótimo! Antes de liberar sua entrada no sistema de alocação, nosso sistema precisa validar alguns conhecimentos básicos.' },
            { speaker: 'SECRETÁRIA',    type: 'secretaria',   text: 'É um procedimento padrão.' },
            { speaker: 'SECRETÁRIA',    type: 'secretaria',   text: 'Resolva este desafio sobre tipos de IA e sua credencial de acesso será autorizada. Preparado(a)?' },
        ];

        this.interactionMensage = this.add.text(350, 370, '', {

            ...style,
            wordWrap: { width: 210 }

        }).setVisible(false).setScrollFactor(0).setDepth(100);

        this.exclamationIcon = this.add.image(0, 0, 'exclamation').setScale(0.08).setVisible(false).setDepth(100);
        this.dialogIcon = this.add.image(0, 0, 'dialogIcon').setScale(0.08).setVisible(false).setDepth(100);

        // ── Player ────────────────────────────────────
        this.player = this.physics.add.sprite(645, 1700, 'player'); // começa em 1700 (acima da posição final 1900)
        this.player.setFrame(1);
        this.player.body.setSize(19, 32);
        this.player.body.setOffset(6, 16);
        this.player.setCollideWorldBounds(true);
        this.registry.set('character', 'player');
        this.registry.events.on('changedata-character', (parent, value) => {
            console.log('Personagem selecionado:', value);
            this.player.setTexture(value);
            this.anims.create({
                key: 'walk-lateral',
                frames: this.anims.generateFrameNumbers(value, { frames: [6, 7, 8, 7] }),
                frameRate: 5,
                repeat: -1
            });
            this.anims.create({
                key: 'walk-up',
                frames: this.anims.generateFrameNumbers(value, { frames: [9, 10, 11, 10] }),
                frameRate: 5,
                repeat: -1
            });
            this.anims.create({
                key: 'walk-down',
                frames: this.anims.generateFrameNumbers(value, { frames: [0, 1, 2, 1] }),
                frameRate: 5,
                repeat: -1
            });
        });

        this.anims.create({
            key: 'open_door',
            frames: this.anims.generateFrameNumbers('glass_door', { start: 0, end: 6 }),
            frameRate: 10,
            repeat: 0
        });
        this.anims.create({
            key: 'close_door',
            frames: this.anims.generateFrameNumbers('glass_door', { start: 6, end: 0 }),
            frameRate: 10,
            repeat: 0
        });

        const doorObjects = map.createFromObjects('door', { key: 'glass_door' });
        this.doors = doorObjects;
        doorObjects.forEach(door_obj => {
            this.configureDoor(door_obj);
        })

        const npcObjects = map.createFromObjects('npcs', { classType: Phaser.GameObjects.Sprite });
        this.npcs = npcObjects;
        npcObjects.forEach(npc_obj => {
            this.configureNpc(npc_obj);
        });

        // ── Teclas ────────────────────────────────────
        this.keyE = this.input.keyboard.addKey('E');
        this.keyObjects = this.input.keyboard.addKeys({ 
            W: 'W', A: 'A', S: 'S', D: 'D', 
            back: 'ESC',
            up: 'UP', down: 'DOWN', left: 'LEFT', right: 'RIGHT'
        });

        // ── Colisões ──────────────────────────────────
        wallLayer.setCollisionByExclusion([-1]);
        decoLayer.setCollisionByExclusion([-1]);
        this.physics.add.collider(this.player, wallLayer);
        this.physics.add.collider(this.player, decoLayer);

        // ── Profundidade das camadas ──────────────────
        floorLayer.setDepth(0);
        wallLayer.setDepth(10);
        wallDecoLayer.setDepth(20);
        decoLayer.setDepth(40);
        decoObjLayer.setDepth(50);
        this.player.setDepth(55);
        topWallLayer.setDepth(65);

        // ── Mundo e câmera ────────────────────────────
        this.physics.world.setBounds(0, 0, 2560, 2560);
        this.cameras.main.setBounds(0, 0, 2560, 2560);
        this.cameras.main.startFollow(this.player);
        this.cameras.main.setZoom(1);

        
    }

    update() {
        // ── Animação de entrada ───────────────────────
        // Enquanto animating for true, só roda a física manual
        // Quando terminar, animating vira false e o jogo flui normalmente
        if (this.animating) {
            this.renderPosition();
            return; // interrompe o update — não executa movimento nem input
        }

        this.movePlayer();
        this.animPlayer();

        if(Phaser.Input.Keyboard.JustDown(this.keyObjects.back)) {
            console.log('Voltando para o menu...');
            this.scene.wake('Start');
            const pauseEffect = this.cameras.main.postFX.addPixelate(16);
            this.tweens.add({
                targets: pauseEffect,
                amount: { from: -1, to: 16 },
                duration: 900,
                ease: 'Power2',
                onComplete: () => {
                    this.scene.pause();
                }
            });
        }

        document.title = `x: ${Math.floor(this.player.x)}  y: ${Math.floor(this.player.y)}`;
    }

    renderPosition() {
        // dt = tempo do último frame em segundos (ex: 0.016 para 60fps)
        // Dividir por 1000 converte milissegundos para segundos
        const dt = this.game.loop.delta / 1000;

        // Aumenta a velocidade a cada frame: v = v + a * dt
        // Ex: se acceleration=800 e dt=0.016 → velocity aumenta 12.8 px/s por frame
        this.velocity += this.acceleration * dt;

        // Calcula a nova posição Y somando o deslocamento deste frame: y = y + v * dt
        // Quanto maior a velocity, maior o salto de posição a cada frame
        const novaY = this.player.y + this.velocity * dt;
        const novaX = this.player.x + this.velocityX * dt

        // Verifica se passou da posição final (1900)
        // Usa >= em vez de == porque com floats nunca seria exatamente 1900
        if (novaY >= 1900) {
            this.player.setPosition(novaX, novaY); // trava exatamente na posição final
            this.velocity = 0;  
            this.velocityX = 0     // zera a velocidade
            this.animating = false;  // libera o jogo para funcionar normalmente
            return;
        }

        // Move o player para a nova posição calculada
        // Usamos setPosition em vez de física do Phaser para ter controle total
        this.player.setPosition(novaX, novaY);
    }

    changeRoleAnim() {
        const role_index = this.registry.get('role_index');
        const closeAnim = this.cameras.main.postFX.addPixelate(32);
        const openAnim = this.cameras.main.postFX.addPixelate(1);

        this.tweens.add({
            targets: closeAnim,
            amount: { from: 1, to: 32 },
            duration: 1000,
            ease: 'linear',
            onComplete: () => {
                closeAnim.amount = 32;
                this.player.setPosition(782, 1900);
                this.player.setVelocity(0);
                this.player.body.reset(782, 1900);
                this.player.setFrame(1);
                
                this.npcs.forEach(npc => {
                    npc.nearZone = false;
                    npc.messageHappened = false;
                });
                this.interactionMensage.setVisible(false);
                this.exclamationIcon.setVisible(false);
                this.dialogIcon.setVisible(false);
                this._abrirDialogo(this.rolesData[role_index]);
                
                this.cameras.main.postFX.remove(closeAnim);
                this.tweens.add({
                    targets: openAnim,
                    amount: { from: 32, to: 1 },
                    duration: 1000,
                    ease: 'linear',
                    onComplete: () => {
                        openAnim.amount = 4;
                        this.cameras.main.postFX.remove(openAnim);
                    }
                })
            }
        })
    }

    movePlayer() {
        this.player.setVelocity(0);

        if ((this.keyObjects.A.isDown || this.keyObjects.left.isDown) && (this.keyObjects.W.isDown || this.keyObjects.up.isDown)) {
            this.player.setVelocityX(-this.speed * 0.7071067812);
            this.player.setVelocityY(-this.speed * 0.7071067812);
            return;
        } else if ((this.keyObjects.A.isDown || this.keyObjects.left.isDown) && (this.keyObjects.S.isDown || this.keyObjects.down.isDown)) {
            this.player.setVelocityX(-this.speed * 0.7071067812);
            this.player.setVelocityY(this.speed * 0.7071067812);
            return;
        } else if ((this.keyObjects.D.isDown || this.keyObjects.right.isDown) && (this.keyObjects.W.isDown || this.keyObjects.up.isDown)) {
            this.player.setVelocityX(this.speed * 0.7071067812);
            this.player.setVelocityY(-this.speed * 0.7071067812);
            return;
        } else if ((this.keyObjects.D.isDown || this.keyObjects.right.isDown) && (this.keyObjects.S.isDown || this.keyObjects.down.isDown)) {
            this.player.setVelocityX(this.speed * 0.7071067812);
            this.player.setVelocityY(this.speed * 0.7071067812);
            return;
        }
        if (this.keyObjects.A.isDown || this.keyObjects.left.isDown) this.player.setVelocityX(-this.speed);
        if (this.keyObjects.D.isDown || this.keyObjects.right.isDown) this.player.setVelocityX(this.speed);
        if (this.keyObjects.W.isDown || this.keyObjects.up.isDown) this.player.setVelocityY(-this.speed);
        if (this.keyObjects.S.isDown || this.keyObjects.down.isDown) this.player.setVelocityY(this.speed);
    }

    animPlayer() {
        if (this.keyObjects.A.isDown || this.keyObjects.left.isDown) {
            this.player.setFlip(true, false);
            this.playAnim('walk-lateral');
        } else if (this.keyObjects.D.isDown || this.keyObjects.right.isDown) {
            this.player.setFlip(false, false);
            this.playAnim('walk-lateral');
        } else if (this.keyObjects.W.isDown || this.keyObjects.up.isDown) {
            this.playAnim('walk-up');
        } else if (this.keyObjects.S.isDown || this.keyObjects.down.isDown) {
            this.playAnim('walk-down');
        } else {
            this.playAnim('idle');
        }
    }

    playAnim(key) {
        if (this.currentAnim !== key) {
            if (key === "idle") {
                this.player.anims.stop();
                this.currentAnim = key;
                return;
            }
            this.player.anims.play(key, true);
            this.currentAnim = key;
        }
    }

    _abrirDialogo(falas, puzzle = false, npc_obj = false) {
        if (this.scene.isActive('DialogScene')) return;

        this.player.setVelocity(0);
        this.scene.pause();

        this.scene.launch('DialogScene', {
            dialog: falas,
            onEnd: (sucess) => {
                this.scene.resume();
            },
            puzzle: puzzle,
            npc: npc_obj
        });
    }

    configureDoor(door) {
        this.physics.add.existing(door, true);
        door.body.setSize(64, 64);
        door.setScale(1.8, 2.2);
        door.y -= 4;
        door.setDepth(60);
        door.opened = false;
        door.block = door.getData('block');
        door.nearZone = false;
        door.level = door.getData('level');

        const nearZone = this.add.zone(door.x, door.y, 100, 140);
        const nearZone2 = this.add.zone(door.x, door.y, 120, 160);
        this.physics.add.existing(nearZone, true);
        this.physics.add.existing(nearZone2, true);
        this.physics.add.overlap(this.player, nearZone, () => {
            door.nearZone = true;
            if (!door.block && !door.opened) {
                this.speed = 50;
                door.anims.play('open_door', true);
                door.once('animationcomplete', () => {
                    this.speed = 150;
                    door.opened = true;
                    door.body.checkCollision.none = true;
                })
            }
        })
        this.physics.add.overlap(this.player, nearZone2, () => {
            if (door.opened && !door.nearZone) {
                door.anims.stop();
                door.anims.play('close_door', true);
                door.once('animationcomplete', () => {
                    door.setFrame(0);
                    door.opened = false;
                    door.body.checkCollision.none = false;
                })
            }
            if (door.nearZone) {
                door.nearZone = false;
            }
        });

        const batenteEsquerdo = this.add.zone(door.x - 22, door.y+4, 20, 62);
        this.physics.add.existing(batenteEsquerdo, true);
        this.physics.add.collider(this.player, batenteEsquerdo);
        
        const batenteDireito = this.add.zone(door.x + 22, door.y+4, 20, 62);
        this.physics.add.existing(batenteDireito, true);
        this.physics.add.collider(this.player, batenteDireito);
        this.physics.add.collider(this.player, door);
    }

    configureNpc(npc) {
        const name = npc.name;
        const direction = npc.getData('direction');

        if(this.textures.exists(name)) {
            npc.setTexture(name)
        } else {
            npc.setTexture('general');
        }
        npc.setDepth(55);
        npc.nearZone = false;
        npc.messageHappened = false;
        npc.won1 = npc.getData('won1');
        npc.won2 = npc.getData('won2');

        switch (direction) {
            case 'down': npc.setFrame(1); break;
            case 'up': npc.setFrame(10); break;
            case 'left': npc.setFrame(4); break;
            case 'right': npc.setFrame(7); break;
            default: npc.setFrame(1); break;
        }
        const npcZone = this.add.zone(npc.x, npc.y+8, 160, 100);
        const npcZone2 = this.add.zone(npc.x, npc.y+8, 180, 120);
        this.physics.add.existing(npcZone, true);
        this.physics.add.existing(npcZone2, true);
        this.physics.add.overlap(this.player, npcZone, () => {
            npc.nearZone = true;
            if(typeof this.speechs[name][this.registry.get('role_index')] === 'undefined') return;
            this.interactionMensage.setVisible(true).setText(`Pressione E para interagir com ${name}`);
            this.exclamationIcon.setVisible(true).setPosition(npc.x + 5, npc.y - 25).setDepth(100);
            npc.messageHappened = true;
            if (Phaser.Input.Keyboard.JustDown(this.keyE)) {
                this._abrirDialogo(this.speechs[name][this.registry.get('role_index')].speech, this.speechs[name][this.registry.get('role_index')].puzzle, npc);
                this.exclamationIcon.setVisible(false);
                this.dialogIcon.setVisible(true).setPosition(npc.x + 5, npc.y - 25).setDepth(100);
            }
        });
        this.physics.add.overlap(this.player, npcZone2, () => {
            if(npc.messageHappened && !npc.nearZone) {
                this.interactionMensage.setVisible(false);
                this.dialogIcon.setVisible(false);
                this.exclamationIcon.setVisible(false);
            }
            if (npc.nearZone) {
                npc.nearZone = false;
            }
        });
    }

    unlockDoor(level_index) {
        console.log(`Tentando destravar porta do nível ${level_index}...`);
        this.doors.forEach(d => {
            console.log(`Porta do nível ${d.level} - bloqueada: ${d.block}`);
            if (d.level === level_index) {
                console.log(`Destrancando porta do nível ${level_index}`);
                d.block = false;
                this.add.sprite( d.x, d.y - 60, 'exclamationG').setScale(0.05).setDepth(200)
               
                
            }
            
        });


        let warning = this.add.text(this.player.x - 100, this.player.y - 50, 'Nova porta destrancada!', {
            fontSize: '14px',
            color: '#00ff00',
            backgroundColor: '#00000046',
            padding: { x: 10, y: 5 },
        }).setDepth(1000);

        setTimeout(() => {
            warning.destroy();
        }, 10000);
    }

    async loadSpeechs() {
        this.speechs = await fetch('src/data/speechs.json').then(res => res.json());
    }

    async loadRoles() {
        this.rolesData = await fetch('src/data/roles.json').then(res => res.json());
    }
}

export default World;