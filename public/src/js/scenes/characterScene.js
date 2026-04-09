export default class CharacterScene extends Phaser.Scene {
    constructor() {
        super({ key: 'CharacterScene' });
    }

    preload() { 
        // Carrega sprites dos personagens
        this.load.spritesheet('FemaleA', './assets/sprites/femaleASpriteSheet.png', { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('FemaleB', './assets/sprites/femaleBSpriteSheet.png', { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('MaleA',   './assets/sprites/maleASpriteSheet.png',   { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('MaleB',   './assets/sprites/maleBSpriteSheet.png',   { frameWidth: 32, frameHeight: 48 });
    }

    create() {
        // Efeito de desfoque saindo do pixelado
        this.cameras.main.postFX.clear();
        const remsumeEffect = this.cameras.main.postFX.addPixelate(-1);

        this.tweens.add({
            targets: remsumeEffect,
            amount: { from: 16, to: -1},
            duration: 900,
            ease: 'Power2'
        });
        
        // Dimensões dos personagens
        const widthE = 80;
        const heightE  = 140;

        // Pega tamanho da tela
        const { width, height } = this.scale;
        const y = height / 2;

        // Personagens disponíveis
        const keys  = ['FemaleA', 'MaleA', 'MaleB', 'FemaleB'];
        

        // Distribui botões na tela
        const spacing = width / (keys.length + 1);

        const buttons = keys.map((key, i) => {
            const x = spacing * (i + 1);

            const btn = this.add.sprite(x, y, key, 1)
                .setDisplaySize(widthE, heightE)
                .setInteractive();

            return btn;
        });

        // Eventos dos botões de personagem
        buttons.forEach((btn, i) => {
            // Aumenta ao passar o mouse
            btn.on('pointerover', () => {
                this.tweens.add({ targets: btn, displayWidth: widthE * 1.2, displayHeight: heightE * 1.2, duration: 150, ease: 'Power2' });
            });
            
            // Volta ao tamanho normal
            btn.on('pointerout', () => {
                this.tweens.add({ targets: btn, displayWidth: widthE, displayHeight: heightE, duration: 150, ease: 'Power2' });
            });
            
            // Seleciona personagem e vai para próxima cena
            btn.on('pointerdown', () => {
                this.scene.sleep();
                this.registry.set('character', keys[i]);
                this.registry.set('started', true);
                this.scene.launch("Context");
            });
        });

        // Título da tela
        this.add.text(width / 2, 60, 'Escolha seu Personagem', {
            fontSize: '20px',
            fontFamily: '"Rajdhani", sans-serif',
            fontStyle: 'bold',
            fill: '#ffffff',
            stroke: '#1a0033',
            strokeThickness: 5,
            shadow: { offsetX: 0, offsetY: 0, color: '#6e6bc66a', blur: 10, fill: true }
        }).setOrigin(0.5, 0).setDepth(100);
    }

    update() {}
}