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
        this.load.image('start', 'assets/img/start_button.png');
        this.load.image('background', 'assets/img/start_screen.jpeg');
        this.load.image('title', 'assets/img/start_title.png');
        this.load.image('options', 'assets/img/options_button.png');
        this.load.image('soundOn', 'assets/img/soundOn.png');
        this.load.image('soundOff', 'assets/img/soundOff.png');
        this.load.image('soundLabel', 'assets/img/soundLabel.png');
        this.load.image('musicLabel', 'assets/img/musicLabel.png');
        this.load.image('backButton', 'assets/img/backButton.png');
       
    }

   

    create() {
        this.soundOff = typeof this.registry.get('soundOff') === 'boolean' ? this.registry.get('soundOff') : false;
        this.musicOff = typeof this.registry.get('musicOff') === 'boolean' ? this.registry.get('musicOff') : false;
        console.log('Sound Off:', this.soundOff);
        console.log('Music Off:', this.musicOff);
        const bg = this.add.image(425, 250, 'background').setScale(0.5);
        bg.postFX.addBlur(0, 2, 2, 1);
        const soundOn = this.add.image(325, 260, 'soundOn').setInteractive();
        const musicOn = this.add.image(525, 260, 'soundOn').setInteractive();
        const soundLabel = this.add.image(325, 200, 'soundLabel');
        const musicLabel = this.add.image(525, 200, 'musicLabel');
        const backButton = this.add.image(100, 50, 'backButton').setInteractive();
        this.registry.set('soundOff', this.soundOff);
        this.registry.set('musicOff', this.musicOff);
    

        backButton.on('pointerdown', () => {
            this.scene.start('Start');
        });

        soundOn.on('pointerdown', () => {
            
            if (this.soundOff) {
            
                soundOn.setTexture('soundOff');
                 
            } else {
                soundOn.setTexture('soundOn');
            } 
            this.soundOff = !this.soundOff;
            this.registry.set('soundOff', this.soundOff);
        });

        musicOn.on('pointerdown', () => {
            
            if (this.musicOff) {
            
                musicOn.setTexture('soundOff');

            } else {
                musicOn.setTexture('soundOn');
            } 
            this.musicOff = !this.musicOff;
            this.registry.set('musicOff', this.musicOff);
        });

        backButton.setScale(0.3);
        soundLabel.setScale(0.42);
        musicLabel.setScale(0.4);
        soundOn.setScale(0.3);
        musicOn.setScale(0.3);
      
 
} // 
}

export default Options;