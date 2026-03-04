class TransitionToGame extends Phaser.Scene {
    constructor() {
        super({
            key: 'TransitionToGame',
            backgroundColor: '#0000000'
        });
    };

    create() {
            this.transitionToSceneB(); // ← dispara a transição ao entrar na scene
    }

    transitionToSceneB() {
        const cam = this.cameras.main;
        const blur = cam.postFX.addBlur(0, 2, 2, 1); // (type, x, y, strength)
        blur.strength = 0;

        this.tweens.add({
            targets: blur,
            strength: 1,
            duration: 1200,
            ease: 'Power2',
            onComplete: () => {
                this.scene.start('World');
        }
            });     
}
}

export default TransitionToGame;