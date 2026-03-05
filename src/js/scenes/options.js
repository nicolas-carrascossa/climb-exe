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
       
    }

   

    create() {
        const bg = this.add.image(450, 250, 'background').setScale(0.5);
        bg.postFX.addBlur(0, 2, 2, 1);
        const soundOn = this.add.image(350, 250, 'soundOn').setInteractive();
        const musicOn = this.add.image(550, 250, 'soundOn').setInteractive();

        soundOn.on('pointerdown', () => {
            
            if (this.soundOff) {
            
                soundOn.setTexture('soundOff');

            } else {
                soundOn.setTexture('soundOn');
            } 
            this.soundOff = !this.soundOff;

        });

        musicOn.on('pointerdown', () => {
            
            if (this.musicOff) {
            
                musicOn.setTexture('soundOff');

            } else {
                musicOn.setTexture('soundOn');
            } 
            this.musicOff = !this.musicOff;

        });


        soundOn.setScale(0.3);
        musicOn.setScale(0.3);
      
 
} // 
}

export default Options;