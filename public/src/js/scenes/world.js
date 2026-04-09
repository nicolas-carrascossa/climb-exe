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
        this.secretarySpeechs = [];
        this.doors = [];
        this.interactionMensage = null;
        this.speed = 150;
        this.scorePainel = null;
        this.roles = ['Candidato', 'Estagiário', 'Analista', 'Gerente', 'Diretor'];
        this.rolesData = [];
        this.roles_score_thresholds = [5, 50, 15, 32];
        this.roleThreshold = this.roles_score_thresholds[0];
        this.npcs = null;
        this.speechs = null;
        this.skipResumeAnim = false;
        this.animating = true;   // true = animação rodando, bloqueia movimento do player
        this.velocity = 0;       // velocidade vertical atual (px/s), começa em 0
        this.acceleration = 800; // "gravidade" da queda (px/s²)
        this.velocityX = 200


        this.animationTime = 0;  // tempo total da animação
        this.initialY = 1700;    // posição vertical inicial
        this.initialVy = 0;      // velocidade vertical inicial
        this.music = null
        this.inNpcZone = false;
        this.blockEsc = false;
    }

    preload() {
        // Mapa do jogo
        this.load.tilemapTiledJSON('tutorial', './assets/mapas/tutorial/tutorial.json');
        
        // Dados de diálogos e cargos
        this.loadSpeechs();
        this.loadRoles();

        // Personagens
        this.load.spritesheet('player', './assets/sprites/female_character.png', {
            frameWidth: 32,
            frameHeight: 48
        });

        // Tilesets
        this.load.image('modern-edits-a5', './assets/mapas/tutorial/modern-edits-a5.png');
        this.load.image('INTERIOR MODERNO B', './assets/mapas/tutorial/INTERIOR MODERNO B.png');
        this.load.image('modern-edits-b', './assets/mapas/tutorial/modern-edits-b.png');
        this.load.image('tilesets_modern___mack_by_milkian_dbz1aoz', './assets/mapas/tutorial/tilesets_modern___mack_by_milkian_dbz1aoz.png');
        this.load.image('INTERIOR MODERNO C', './assets/mapas/tutorial/INTERIOR MODERNO C.png');
        this.load.image('tilesets_fsm_rm2k3_para_vx_ace__set_escritorio_by_milkian_darwtlj', './assets/mapas/tutorial/tilesets_fsm_rm2k3_para_vx_ace__set_escritorio_by_milkian_darwtlj.png');
        this.load.image('Interiors_free_32x32', './assets/mapas/tutorial/Interiors_free_32x32.png');
        this.load.image('Room_Builder_free_32x32', './assets/mapas/tutorial/Room_Builder_free_32x32.png');
        this.load.image('bulb', './assets/sprites/Bulb.png');
        // NPCs
        this.load.spritesheet('glass_door', './assets/sprites/door.png', {
            frameWidth: 64,
            frameHeight: 64
        });
        this.load.spritesheet('Secretaria', './assets/sprites/npcs/secretary.png', {
            frameWidth: 32,
            frameHeight: 48
        });
        this.load.spritesheet('Luiz', './assets/sprites/npcs/luiz.png', {
            frameWidth: 32,
            frameHeight: 48
        });
        this.load.spritesheet('Vitor', './assets/sprites/npcs/vitor.png', {
            frameWidth: 32,
            frameHeight: 48
        });
        this.load.spritesheet('Leo', './assets/sprites/npcs/mentor.png', {
            frameWidth: 32,
            frameHeight: 48
        });
        this.load.spritesheet('Boss', './assets/sprites/npcs/boss.png', {
            frameWidth: 32,
            frameHeight: 48
        });

        this.load.spritesheet('general', './assets/sprites/npcs/general.png', {
            frameWidth: 32,
            frameHeight: 48
        });
        
        // UI e characters
        this.load.image('exclamation', './assets/sprites/exclamation.png');
        this.load.image('dialogIcon', './assets/sprites/dialogIcon.png');
        this.load.spritesheet('FemaleA', './assets/sprites/femaleASpriteSheet.png', { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('FemaleB', './assets/sprites/femaleBSpriteSheet.png', { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('MaleA',   './assets/sprites/maleASpriteSheet.png',   { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('MaleB',   './assets/sprites/maleBSpriteSheet.png',   { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('exclamationG',   './assets/sprites/exclamationG.png',   { frameWidth: 32, frameHeight: 32 });
        
        // Áudio
        this.load.audio('openDoor', './assets/audio/snd_elecdoor_open.wav');
        this.load.audio('interaction', './assets/audio/snd_select.wav');
        this.load.audio('bgMusic', './assets/audio/bgMusic.mp3');
        this.load.audio('hehe', './assets/audio/hehe.mp3');
    }

    create() {
        // Carregamento do mapa e tilesets
        const map = this.make.tilemap({ key: 'tutorial', width: 1536, height: 2560 });
        const tilesets = map.tilesets.map(ts => map.addTilesetImage(ts.name, ts.name));

        // Camadas do mapa
        const floorLayer    = map.createLayer('floor', tilesets, 0, 0);
        const wallLayer     = map.createLayer('wall', tilesets, 0, 0);
        const wallDecoLayer = map.createLayer('wall_deco', tilesets, 0, 0);
        const decoLayer     = map.createLayer('deco', tilesets, 0, 0);
        const decoObjLayer  = map.createLayer('deco_objects', tilesets, 0, 0);
        const topWallLayer  = map.createLayer('topwall', tilesets, 0, 0);
        
        // Áudio
        const cam = this.cameras.main;
        this.registry.set('bgMusic', this.sound.add('bgMusic', { loop: true, volume: 1 }));
        this.registry.get('bgMusic').play();
        this.hehe = this.sound.add('hehe', { loop: false, volume: 2 });

        // Transição pixelada de entrada
        const pauseEffect = this.cameras.main.postFX.addPixelate(16);

        this.tweens.add({
            targets: pauseEffect,
            amount: { from: -1, to: 16 },
            duration: 1000,
            ease: 'Power2'
        });

        // Pausa música ao pausar cena
        this.events.on('pause', () => {
            this.registry.get('bgMusic').pause();
        })
        
        // Retoma com transição de saída
        this.events.on('resume', () => {
            if (!this.registry.get('musicOff')) {
                this.registry.get('bgMusic').resume();
            }
            this.exclamationIcon.setVisible(false)
            this.dialogIcon.setVisible(false)
            
            if (this.skipResumeAnim) {
                this.skipResumeAnim = false;
                return;
            }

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

        // UI de placar
        this.registry.set('role_index', 0);
        this.registry.set('score', 0);

        const fs = 32;
        const pad = { x: 14, y: 8 };
        const scoreStyle = {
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

        this.textRole = this.add.text(5, 5,
            `Cargo :  ${this.roles[this.registry.get('role_index')]}`, scoreStyle)
            .setScrollFactor(0).setDepth(100);

        const y2 = 5 + this.textRole.height;
        this.textIntellect = this.add.text(5, y2, `Intelecto`, {
            ...scoreStyle, backgroundColor: '#00000000', padding: { x: pad.x, y: 0 }
        }).setScrollFactor(0).setDepth(100);

        this.bulbIcon = this.add.image(
            5 + this.textIntellect.width,
            y2 + fs / 2.5,
            'bulb'
        ).setDisplaySize(fs, fs).setOrigin(0.35, 0.6)
        .setScrollFactor(0).setDepth(100);

        this.textScore = this.add.text(
            -8 + this.textIntellect.width + fs + 4, y2,
            `:  ${this.registry.get('score')}`, {
            ...scoreStyle, backgroundColor: '#00000000', padding: { x: 0, y: 0 }
        }).setScrollFactor(0).setDepth(100);

        // Atualiza placar quando pontos mudam
        this.registry.events.on('changedata-score', (parent, value) => {
            this.textScore.setText(`: ${value}`);
            this.textRole.setText(`Cargo: ${this.roles[this.registry.get('role_index')]}`);
            if (value >= this.roleThreshold) {
                this.registry.set('role_index', this.registry.get('role_index') + 1);
                this.roleThreshold = value + this.roles_score_thresholds[this.registry.get('role_index')];
                console.log('Next role threshold: ' + this.roleThreshold);
            }
        });
        this.registry.events.on('changedata-role_index', (parent, value) => {
            this.npcs.forEach((npc)=>{
                if(npc.level == value) {
                    npc.enable();
                } else if (npc.level !== 0) {
                    npc.disable();
                }
            })
            this.changeRoleAnim();
            this.textRole.setText(`Cargo: ${this.roles[value]}`);
            this.textScore.setText(`: ${this.registry.get('score')}`);
            this.unlockDoor(value);
        });


        // Diálogos iniciais da secretária
        this.secretarySpeechs = [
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
            ...scoreStyle,
            wordWrap: { width: 210 }
        }).setVisible(false).setScrollFactor(0).setDepth(100);

        this.exclamationIcon = this.add.image(0, 0, 'exclamation').setScale(0.08).setVisible(false).setDepth(100);
        this.dialogIcon = this.add.image(0, 0, 'dialogIcon').setScale(0.08).setVisible(false).setDepth(100);
        
        // Setup do player
        this.player = this.physics.add.sprite(645, 1700, 'player');
        this.player.setFrame(1);
        this.player.body.setSize(19, 32);
        this.player.body.setOffset(6, 16);
        this.player.setCollideWorldBounds(true);
        this.registry.set('character', 'player');
        this.registry.events.on('changedata-character', (parent, value) => {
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
        
        // Animações de porta e feedback
        this.anims.create({
            key: 'open_door',
            frames: this.anims.generateFrameNumbers('glass_door', { start: 0, end: 7 }),
            frameRate: 10,
            repeat: 0
        });
        this.anims.create({
            key: 'close_door',
            frames: this.anims.generateFrameNumbers('glass_door', { start: 7, end: 0 }),
            frameRate: 10,
            repeat: 0
        });
        this.anims.create({
            key: 'exclamationG_anim',
            frames: this.anims.generateFrameNumbers('exclamationG', { start: 0, end: 7 }),
            frameRate: 10,
            repeat: -1
        });

        // Controles de teclado
        this.keyE = this.input.keyboard.addKey('E');
        this.keyObjects = this.input.keyboard.addKeys({ 
            W: 'W', 
            A: 'A', 
            S: 'S', 
            D: 'D', 
            E: 'E',
            H: 'H',
            back: 'ESC',
            up: 'UP',
            down: 'DOWN',
            left: 'LEFT',
            right: 'RIGHT'
        });

        // Portas
        const doorObjects = map.createFromObjects('door', { key: 'glass_door' });
        this.doors = doorObjects;
        doorObjects.forEach(door_obj => {
            this.configureDoor(door_obj);
        })

        // NPCs
        const npcObjects = map.createFromObjects('npcs', { classType: Phaser.GameObjects.Sprite });
        this.npcs = npcObjects;
        npcObjects.forEach(npc_obj => {
            this.configureNpc(npc_obj);
        });

        // Zonas de descrição
        const descriptionObjectLayer = map.getObjectLayer('description');
        if (descriptionObjectLayer) {
            descriptionObjectLayer.objects.forEach(obj => {
                const zone = this.add.zone(obj.x, obj.y, obj.width, obj.height).setOrigin(0);
                zone.desc = obj.properties.find(f => f.name === 'desc')?.value;
                this.configureDescriptionZone(zone);
            });
        }

        // Configuração de colisões
        wallLayer.setCollisionByExclusion([-1]);
        decoLayer.setCollisionByExclusion([-1]);
        this.physics.add.collider(this.player, wallLayer);
        this.physics.add.collider(this.player, decoLayer);

        // Profundidade das camadas
        floorLayer.setDepth(0);
        wallLayer.setDepth(10);
        wallDecoLayer.setDepth(20);
        decoLayer.setDepth(40);
        decoObjLayer.setDepth(50);
        this.player.setDepth(55);
        topWallLayer.setDepth(65);

        // Câmera e mundo
        this.physics.world.setBounds(0, 0, 2560, 2560);
        this.cameras.main.setBounds(0, 0, 2560, 2560);
        this.cameras.main.startFollow(this.player);
        this.cameras.main.setZoom(1);
    }

    update() {
        if(this.keyObjects.E.isDown && this.keyObjects.H.isDown) {
            if(!this.hehe.isPlaying && !this.registry.get('soundOff')) {
                this.hehe.play();
            }
            this.player.setVelocityX(-100);
            this.player.anims.play('walk-lateral', true);
            this.player.setFlip(false, false);
        } else {
            this.movePlayer();
            this.animPlayer();
        }

        if(Phaser.Input.Keyboard.JustDown(this.keyObjects.back)) {
            if(this.blockEsc) return;
            this.blockEsc = true;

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

        // Animação de entrada customizada
        if (this.animating) {
            this.renderPosition();
            return; // interrompe o update — não executa movimento nem input
        }
    }

    renderPosition() {
        // Calcula física de queda com movimento horizontal
        const dt = this.game.loop.delta / 1000;
        this.animationTime += dt;
        this.velocity = this.initialVy + this.acceleration * this.animationTime;

        const newX = this.player.x + this.velocityX * dt;
        const newY =
            this.initialY +
            this.initialVy * this.animationTime +
            0.5 * this.acceleration * (this.animationTime * this.animationTime);

        // Termina animação ao atingir posição final
        if (newY >= 1900) {
            this.player.setPosition(newX, newY);
            this.velocity = 0;
            this.velocityX = 0;
            this.animating = false;
            return;
        }

        this.player.setPosition(newX, newY);
    }

    changeRoleAnim() {
        // Transição de mudança de cargo com fechamento/abertura pixelada
        this.skipResumeAnim = true;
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
                
                // Reseta NPCs e UI antes do diálogo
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
        // Lê input e aplica velocidade (com normalização diagonal)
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
        // Seleciona animação apropriada baseado no movimento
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
        // Evita repetir mesma animação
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

    _abrirDialogo(speechs, puzzle = false, npc_obj = false) {
        // Pausa mundo e abre diálogo
        if (this.scene.isActive('DialogScene')) return;

        this.player.setVelocity(0);
        this.scene.pause();

        this.scene.launch('DialogScene', {
            dialog: speechs,
            onEnd: (sucess) => {
                this.scene.resume('World');
            },
            puzzle: puzzle, // Passa o nome da cena do puzzle para o diálogo
            npc: npc_obj // Passa o objeto NPC para o diálogo
        });
    }

    configureDescriptionZone(zone) {
        // Cria zona de interação para exibir descrição
        this.physics.add.existing(zone, true);
        this.physics.add.overlap(this.player, zone, () => {
            if (this.inNpcZone) return;
            if (Phaser.Input.Keyboard.JustDown(this.keyE)) {
                this._abrirDialogo([{ speaker: '', type: 'description', text: zone.desc }]);
                this.skipResumeAnim = true;
            }
        }, null, this);
    }

    configureDoor(door) {
        // Setup física e propriedades da porta
        this.physics.add.existing(door, true);
        door.exclamation = this.add.sprite(door.x, door.y - 60, 'exclamationG').setDepth(200);
        door.firstClose = false;
        door.exclamation.setVisible(false);
        door.body.setSize(64, 64);
        door.setScale(1.8, 2.2);
        door.y -= 4;
        door.setDepth(60);
        door.opened = false;
        door.block = door.getData('block');
        door.nearZone = false;
        door.level = door.getData('level');

        // Zonas de detecção para abrir/fechar
        const nearZone = this.add.zone(door.x, door.y, 100, 140);
        const nearZone2 = this.add.zone(door.x, door.y, 120, 160);
        this.physics.add.existing(nearZone, true);
        this.physics.add.existing(nearZone2, true);
        
        // Abre porta ao chegar perto
        this.physics.add.overlap(this.player, nearZone, () => {
            door.nearZone = true;
            if (!door.block && !door.opened) {
                this.speed = 50;
                door.anims.play('open_door', true);
                 if (!this.registry.get('soundOff')) {
                    this.sound.play('openDoor', { volume: 0.1 });
                }
                door.once('animationcomplete', () => {
                    this.speed = 150;
                    door.opened = true;
                    door.body.checkCollision.none = true;
                })
            }
        })
        
        // Fecha porta ao sair
        this.physics.add.overlap(this.player, nearZone2, () => {
            if (door.opened && !door.nearZone) {
                door.anims.stop();
                door.anims.play('close_door', true);
                door.once('animationcomplete', () => {
                    if (!door.firstClose) {
                        door.firstClose = true;
                        door.exclamation.setVisible(false);
                        return;
                    }
                    door.setFrame(0);
                    door.opened = false;
                    door.body.checkCollision.none = false;
                })
            }
            if (door.nearZone) {
                door.nearZone = false;
            }
        });

        // Batentes da porta para colisão nos lados
        const leftJamb = this.add.zone(door.x - 22, door.y+4, 12, 62);
        this.physics.add.existing(leftJamb, true);
        this.physics.add.collider(this.player, leftJamb);
        
        const rightJamb = this.add.zone(door.x + 22, door.y+4, 12, 62);
        this.physics.add.existing(rightJamb, true);
        this.physics.add.collider(this.player, rightJamb);
        this.physics.add.collider(this.player, door);
    }

    configureNpc(npc) {
        // Setup física e propriedades do NPC
        this.physics.add.existing(npc, true)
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
        npc.level = npc.getData('level');
        npc.won = []

        // Frame inicial baseado na direção
        switch (direction) {
            case 'down': npc.setFrame(1); break;
            case 'up': npc.setFrame(10); break;
            case 'left': npc.setFrame(4); break;
            case 'right': npc.setFrame(7); break;
            default: npc.setFrame(1); break;
        }
        
        // Zonas de interação
        const npcZone = this.add.zone(npc.x, npc.y+8, 160, 100);
        const npcZone2 = this.add.zone(npc.x, npc.y+8, 180, 120);

        this.physics.add.existing(npcZone, true);
        this.physics.add.existing(npcZone2, true);

        // Funções para ativar/desativar NPC
        npc.disable = () => {
            npc.setActive(false).setVisible(false);
            npc.body.enable = false;
            npcZone.body.enable = false;
            npcZone2.body.enable = false;
            npcZone.setActive(false).setVisible(false);
            npcZone2.setActive(false).setVisible(false);
        }

        npc.enable = () => {
            npc.setActive(true).setVisible(true);
            npc.body.enable = true;
            npcZone.body.enable = true;
            npcZone2.body.enable = true;
            npcZone.setActive(true).setVisible(true);
            npcZone2.setActive(true).setVisible(true);
        }

        // Interação ao chegar perto
        this.physics.add.overlap(this.player, npcZone, () => {
            npc.nearZone = true;
            if(typeof this.speechs[name][this.registry.get('role_index')] === 'undefined') return;
            this.interactionMensage.setVisible(true).setText(`Pressione E para interagir com ${name}`);
            this.exclamationIcon.setVisible(true).setPosition(npc.x + 5, npc.y - 25).setDepth(100);
            npc.messageHappened = true;
            this.inNpcZone = true;
            if (Phaser.Input.Keyboard.JustDown(this.keyE)) {
                this.inNpcZone = false;
                if (!this.registry.get('soundOff')) {
                    this.sound.play('interaction', { volume: 0.4 });
                }
                const puzzle = this.speechs[name][this.registry.get('role_index')].puzzle ? this.speechs[name][this.registry.get('role_index')].puzzle : false;
                this._abrirDialogo(this.speechs[name][this.registry.get('role_index')].speech, puzzle, npc);
                this.exclamationIcon.setVisible(false);
                this.dialogIcon.setVisible(true).setPosition(npc.x + 5, npc.y - 25).setDepth(100);
            }
        });
        
        // Limpa UI ao sair da zona
        this.physics.add.overlap(this.player, npcZone2, () => {
            if(npc.messageHappened && !npc.nearZone) {
                this.inNpcZone = false;
                this.interactionMensage.setVisible(false);
                this.dialogIcon.setVisible(false);
                this.exclamationIcon.setVisible(false);
            }
            if (npc.nearZone) {
                npc.nearZone = false;
            }
        });

        // Desativa NPC se não for do nível atual
        if (npc.level != this.registry.get("role_index")) {
            npc.disable()
        }
    }

    unlockDoor(level_index) {
        // Destranca porta do nível alcançado
        this.doors.forEach(d => {
            if (d.level === level_index) {
                d.block = false;
                d.exclamation.setVisible(true);
                d.exclamation.play('exclamationG_anim');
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
        // Carrega diálogos JSON
        this.speechs = await fetch('./src/data/speechs.json').then(res => res.json());
    }

    async loadRoles() {
        // Carrega dados de cargos JSON
        this.rolesData = await fetch('./src/data/roles.json').then(res => res.json());
    }

}

export default World;