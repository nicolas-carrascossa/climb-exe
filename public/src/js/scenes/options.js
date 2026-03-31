class Options extends Phaser.Scene {
    constructor() {
        super({
            key: 'Options',
            backgroundColor: '#000000'
        });
        this.soundOff = false
        this.musicOff = false
    }
    preload() {
        this.load.image('start', './public/assets/img/start_button.png');
        this.load.image('background', './public/assets/img/start_screen.jpeg');
        this.load.image('title', './public/assets/img/start_title.png');
        this.load.image('options', './public/assets/img/options_button.png');
        this.load.image('soundOn', './public/assets/img/soundOn.png');
        this.load.image('soundOff', './public/assets/img/soundOff.png');
        this.load.image('soundLabel', './public/assets/img/soundLabel.png');
        this.load.image('musicLabel', './public/assets/img/musicLabel.png');
        this.load.image('backButton', './public/assets/img/backButton.png');
    }
    create() {
        this.soundOff = typeof this.registry.get('soundOff') === 'boolean' ? this.registry.get('soundOff') : false;
        this.musicOff = typeof this.registry.get('musicOff') === 'boolean' ? this.registry.get('musicOff') : false;
        const bg = this.add.image(425, 250, 'background').setScale(0.5);
        bg.postFX.addBlur(0, 2, 2, 1);
        const soundOn = this.add.image(325, 260, 'soundOn').setInteractive();
        const musicOn = this.add.image(525, 260, 'soundOn').setInteractive();
        const soundLabel = this.add.image(525, 200, 'soundLabel');
        const musicLabel = this.add.image(325, 200, 'musicLabel');
        const backButton = this.add.image(100, 50, 'backButton').setInteractive();
        soundOn.setTexture(this.soundOff ? 'soundOff' : 'soundOn');
        musicOn.setTexture(this.musicOff ? 'soundOff' : 'soundOn');

        backButton.on('pointerdown', () => {
            this.scene.stop();
            this.scene.wake('Start');
        });

        soundOn.on('pointerdown', () => {
            this.soundOff = !this.soundOff;
            soundOn.setTexture(this.soundOff ? 'soundOff' : 'soundOn');
            this.registry.set('soundOff', this.soundOff);

            this.sound.sounds.forEach(s => {
                if (this.soundOff) {
                    s.pause();
                } else {
                    s.resume();
                }
            });
        });

        musicOn.on('pointerdown', () => {
            this.musicOff = !this.musicOff;
            musicOn.setTexture(this.musicOff ? 'soundOff' : 'soundOn');
            this.registry.set('musicOff', this.musicOff);

            const music = this.sound.sounds.find(s => s.key === 'bgMusic');
            if (!music) return;
            if (this.musicOff) {
                music.pause();
            } else {
                music.resume();
            }
        });

        backButton.setScale(0.3);
        soundLabel.setScale(0.42);
        musicLabel.setScale(0.4);
        soundOn.setScale(0.3);
        musicOn.setScale(0.3);
    }
}
export default Options;