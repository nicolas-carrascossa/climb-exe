class PuzzleTeste extends Phaser.Scene {
    constructor() {
        
        super({
            key: 'puzzleTeste'
        });

    this.gravity = 10;

    }

    init(data) {
        this.HUD = {
        fontSize: '20px',
        fontFamily: '"Rajdhani", sans-serif',
        fontStyle: 'bold',
        fill: '#ffffff',
        stroke: '#1a0033',
        strokeThickness: 5,
        shadow: { offsetX: 0, offsetY: 0, color: '#6e6bc66a', blur: 10, fill: true }
        };
        this.HUD_SM = { ...this.HUD, fontSize: '15px' };
        this.HUD_LG = { ...this.HUD, fontSize: '26px' };
        this.dados = []
    
}

    preload() {

        this.load.image('bola', 'assets/sprites/teste.png');

    }

    create() {
    
        this.add.rectangle(0, 0, 900, 500, 0x0000FF).setOrigin(0, 0);
        this.add.text(450, 100, "Filtre os dados", {
            ...this.HUD_LG
        }).setOrigin(0.5).setScrollFactor(0);

        this.bola = this.physics.add.image(450, 10, 'bola').setScale(0.1);
        this.bola.setGravityY(this.gravity);


        this.keySpacebar = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.keyQ = this.input.keyboard.addKey("Q");
        this.keyE = this.input.keyboard.addKey("E");
    
    }

        
    

    update() {

        if (this.keySpacebar.isDown) {
            this.gravity *= 1.3
            this.bola.setGravityY(this.gravity);
        }
        if (Phaser.Input.Keyboard.JustDown(this.keyQ) && this.bola.x - 300 > 50) { // ← Limite esquerdo

             this.bola.setPosition(this.bola.x - 300, this.bola.y);   
            
        } else if (Phaser.Input.Keyboard.JustDown(this.keyE) && this.bola.x + 300 < 850) {

                this.bola.setPosition(this.bola.x + 300, this.bola.y);
                
        } else {

            this.bola.setVelocityX(0);
        }


    }
}


export default PuzzleTeste;




