export default class CharacterScene extends Phaser.Scene {
    constructor() {
        super({ key: 'CharacterScene' });
    }

    preload() { 
        this.load.spritesheet('FemaleA', './public/assets/sprites/femaleASpriteSheet.png', { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('FemaleB', './public/assets/sprites/femaleBSpriteSheet.png', { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('MaleA',   './public/assets/sprites/maleASpriteSheet.png',   { frameWidth: 32, frameHeight: 48 });
        this.load.spritesheet('MaleB',   './public/assets/sprites/maleBSpriteSheet.png',   { frameWidth: 32, frameHeight: 48 });
    }

    create() {
        this.cameras.main.postFX.clear();
        const remsumeEffect = this.cameras.main.postFX.addPixelate(-1);

        this.tweens.add({
            targets: remsumeEffect,
            amount: { from: 16, to: -1},
            duration: 900,
            ease: 'Power2'
            // onComplete: () => {
            //     this.cameras.main.postFX.clear(); // remove todos os efeitos da câmera
            // }
        });
        const widthE = 80;
        const heightE  = 140;

        const { width, height } = this.scale;
        const y = height / 2;

        const keys  = ['FemaleA', 'MaleA', 'MaleB', 'FemaleB'];
        

        // Espaça os 4 botões igualmente pela largura da tela
        const spacing = width / (keys.length + 1);

        const buttons = keys.map((key, i) => {
            const x = spacing * (i + 1);

            const btn = this.add.sprite(x, y, key, 1)
                .setDisplaySize(widthE, heightE)
                .setInteractive();

            return btn;
        });

        buttons.forEach((btn, i) => {
            btn.on('pointerover', () => {
                this.tweens.add({ targets: btn, displayWidth: widthE * 1.2, displayHeight: heightE * 1.2, duration: 150, ease: 'Power2' });
            });
            btn.on('pointerout', () => {
                this.tweens.add({ targets: btn, displayWidth: widthE, displayHeight: heightE, duration: 150, ease: 'Power2' });
            });
            btn.on('pointerdown', () => {
                this.scene.sleep();
                // this.scene.resume('World');
                this.registry.set('character', keys[i]);
                this.registry.set('started', true);
                // this.scene.pause("World");
                this.scene.launch("Context");
            });
        });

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