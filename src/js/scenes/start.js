class Start extends Phaser.Scene {
    constructor() {
        super({
            key: 'Start',
            backgroundColor: '#000000'
        });
    }

    preload() {
        this.load.image('start', 'assets/img/start_button.png');
        this.load.image('background', 'assets/img/start_screen.jpeg');
    }

    create() {
        this.add.image(450, 250, 'background').setScale(0.5);
        const startButton = this.add.image(450, 400, 'start').setInteractive();
        startButton.setScale(0.5);
        startButton.on('pointerdown', () => {
            const cam = this.cameras.main;
            const blur = cam.postFX.addBlur(0, 2, 2, 1);
            blur.strength = 0;

            this.tweens.add({
                targets: blur,
                strength: 1,
                duration: 900,
                ease: 'Power2',
                onComplete: () => {
                    this.scene.start('World');
                }
            });
        });
    }
} // ← estava faltando isso

export default Start;