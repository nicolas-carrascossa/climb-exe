class Credits extends Phaser.Scene {
    constructor() {
        super({
            key: 'Credits'
        });
    }
    preload() {
        this.load.image('sceneCredits', './public/assets/img/sceneCredits.png');
        this.load.image('backButton', './public/assets/img/backButton.png');
    }
    create() {
        this.add.image(450, 300, 'sceneCredits').setScale(0.2);
        const backButton = this.add.image(100, 50, 'backButton').setInteractive();

        backButton.on('pointerdown', () => {
            this.scene.stop();
            this.scene.wake('Start');
        });
        backButton.setScale(0.3);
    }
}
export default Credits;