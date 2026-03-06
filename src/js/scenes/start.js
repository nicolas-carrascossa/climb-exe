class Start extends Phaser.Scene {
    constructor() {
        super({
            key: 'Start'
        });
    }

    preload() {
        this.load.image('start', 'assets/img/start_button.png');
        this.load.image('resume', 'assets/img/resumeButton.png');
        this.load.image('background', 'assets/img/start_screen.jpeg');
        this.load.image('title', 'assets/img/start_title.png');
        this.load.image('options', 'assets/img/options_button.png');
        this.load.image('wasd', 'assets/img/wasd.png');
    }

   

    create() {
        this.scene.launch('World');   // inicia sem tirar o foco do Start
        this.scene.get('World').events.once('create', () => {
            this.scene.pause('World');
            this.scene.bringToTop('Start');
        });

        const title = this.add.image(450, 100, 'title').setScale(1);

        const wasd = this.add.image(850, 450, 'wasd').setScale(0.1);

        const optionsButton = this.add.image(450, 330, 'options').setInteractive();
        optionsButton.setScale(0.45);
        optionsButton.setBody
        optionsButton.on('pointerdown', () => {
            this.scene.sleep();
            this.scene.run('Options');
            this.scene.bringToTop('Options');
        });

        const startButton = this.add.image(450, 250, 'start').setInteractive();
        console.log(this.registry.get('started') ? 'resume' : 'start');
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
                    this.scene.sleep();
                    this.scene.resume('World');
                    this.events.on('wake', () => {
                        cam.postFX.clear();
                        startButton.setTexture('resume');
                        startButton.setScale(0.52);
                    });
                }
            });
        });
    }
} // 

export default Start;