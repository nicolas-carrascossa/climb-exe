class Credits extends Phaser.Scene {
    constructor() {
        super({
            key: 'Credits'
        });
    }
    preload() {
        // Carrega assets de créditos
        this.load.image('sceneCredits', './assets/img/sceneCredits.png');
        this.load.image('backButton', './assets/img/backButton.png');
    }
    create() {
        // Imagem de créditos
        this.add.image(450, 300, 'sceneCredits').setScale(0.2);
        
        // Botão para voltar
        const backButton = this.add.image(100, 50, 'backButton').setInteractive();

        backButton.on('pointerdown', () => {
            this.scene.stop();
            this.scene.wake('Start');
        });
        
        backButton.setScale(0.3);
    }
}
export default Credits;