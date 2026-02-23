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
    backgroundColor: 0x000000, // ✅ evita o null.r (pode ser qualquer cor)
    physics: {
        default: 'arcade',
        arcade: { debug: true }
    },
    scene: { preload, create, update }
};

const game = new Phaser.Game(config);

// Inicialização de variáveis globais
let player, bos, keyObjects, promptText, cursors, dialogueBox, dialogueText;
let isDialogueActive = false;
let canInteract = false;
let currentAnim = '';
let isMoving = false;
const tileSize = 32;
let eKey;


function preload() {
    // Carregamento das sprites e do JSON (feito via Tiled) do mapa
    this.load.tilemapTiledJSON('tutorial', 'assets/mapas/tutorial/tutorial.json')
    // this.load.spritesheet('player', 'assets/sprites/main_character.png', {
    //     frameWidth: 32,
    //     frameHeight: 32
    // });
    this.load.spritesheet('player', 'assets/sprites/female_character.png', {
        frameWidth: 32,
        frameHeight: 48
    });
    this.load.spritesheet('boss', 'assets/sprites/officesprites/WorkerSheetBrownWhite.png', {
        frameWidth: 16,
        frameHeight: 16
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

function create() {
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
    player = this.physics.add.sprite(768, 1900, 'player');
    player.body.setSize(19, 32);
    player.body.setOffset(6, 16);

    // Criar NPC "Chefe"
    boss = this.physics.add.sprite(1010, 620, 'boss').setScale(2);

    // Criar caixa de texto
    promptText = this.add.text(
        450, 400, '',
        { 
            fontSize: '14px', 
            backgroundColor: '#333', 
            padding: { x: 8, y: 4 },
            color: '#fff'
        }
    ).setOrigin(0.5).setVisible(false).setScrollFactor(0).setDepth(100);

    dialogueBox = this.add.rectangle(
        450, 400, 220, 80, 0x000000, 0.9
    ).setVisible(false).setScrollFactor(0).setDepth(100);

    dialogueText = this.add.text(
        350, 370, '', 
        { 
            fontSize: '13px', 
            color: '#fff', 
            wordWrap: { width: 210 } 
        }
    ).setVisible(false).setScrollFactor(0).setDepth(100);

    // Ativar colisão do player
    player.setCollideWorldBounds(true);

    // Variáveis que guardam os objetos que representam as teclas usadas no jogo
    eKey = this.input.keyboard.addKey('E');
    keyObjects = this.input.keyboard.addKeys({
        W: "W",
        A: "A",
        S: "S",
        D: "D",
        interact: "E"
    })



    // Animações
    // this.anims.create({
    //     key: 'idle',
    //     frames: this.anims.generateFrameNumbers('player', { start: 0, end: 1 }),
    //     frameRate: 2,
    //     repeat: -1
    // });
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
    boss.anims.play('idle-boss');

    // Colisão de cada camada sendo definida exlcuindo apenas os blocos vazios do colisor
    wallLayer.setCollisionByExclusion([-1]);
    doorLayer.setCollisionByExclusion([-1]);
    decoLayer.setCollisionByExclusion([-1]);
    this.physics.add.collider(player, wallLayer);
    this.physics.add.collider(player, doorLayer);
    this.physics.add.collider(player, decoLayer);


    // Altura das camadas e objetos
    floorLayer.setDepth(0);
    wallLayer.setDepth(10);
    wallDecoLayer.setDepth(20);
    doorLayer.setDepth(30);
    decoLayer.setDepth(40);
    decoObjLayer.setDepth(50);
    player.setDepth(55);
    boss.setDepth(55);
    topWallLayer.setDepth(65);


    // Configuração das barreiras do mundo
    this.physics.world.setBounds(0, 0, 1536, 2560);

    // Configuração da câmera
    this.cameras.main.setBounds(0, 0, 1536, 2560);
    this.cameras.main.startFollow(player);
    this.cameras.main.setZoom(1)
}




function update() {
    // Bloqueio de controle durante a tela de start
    if (!play) {
        return;
    }

    // Velocidade padrão
    const speed = 150;

    // Interação com o Chefe
    let distanceBoss = Phaser.Math.Distance.Between(
        player.x, player.y,
        boss.x, boss.y
    );

    if (isDialogueActive) {
        player.setVelocity(0);
        
        if (Phaser.Input.Keyboard.JustDown(eKey)) {
            closeDialogue();
        }
        return;
    }

    if (distanceBoss <= 100) {
        canInteract = true;
        promptText.setText('[E] Fala com o Chefe');
        promptText.setVisible(true);

        if (Phaser.Input.Keyboard.JustDown(eKey)) {
            openTextBox();
        }
    } else {
        canInteract = false;
        promptText.setVisible(false);
    }

    // Lógica de movimentação e animação de caminhar
    player.setVelocity(0);

    if (keyObjects.A.isDown) {
        player.setFlip(true, false);
        playAnim("walk-lateral");
    } else if (keyObjects.D.isDown) {
        player.setFlip(false, false);
        playAnim('walk-lateral');
    } else if (keyObjects.W.isDown) {
        playAnim('walk-up');
    } else if (keyObjects.S.isDown) {
        playAnim('walk-down')
    } else {
        playAnim('idle')
    }

    if (keyObjects.A.isDown) {
        player.setVelocityX(-speed);
    }
    if (keyObjects.D.isDown) {
        player.setVelocityX(speed);
    }
    if (keyObjects.W.isDown) {
        player.setVelocityY(-speed);
    }
    if (keyObjects.S.isDown) {
        player.setVelocityY(speed);
    }

}

// Função que inicia a animação com base na direção de movimento do personagem
function playAnim(key) {
    if (currentAnim !== key) {
        if (key === 'idle') {
            player.anims.stop();
            currentAnim = key;
            return;
        }
        player.anims.play(key, true);
        currentAnim = key;
    }
}

// Função que abre a caixa de fala do Chefe
function openTextBox() {
    isDialogueActive = true;
    promptText.setVisible(false);
    dialogueBox.setVisible(true);
    dialogueText.setVisible(true);
    dialogueText.setText('Olá! Eu sou uma prova de conceito');
}

// Função que fecha a caixa de dialogo do Chefe
function closeDialogue() {
    isDialogueActive = false;
    dialogueBox.setVisible(false);
    dialogueText.setVisible(false);
}