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
            this.scene.start('World');
        });
    }
}

export default Start;