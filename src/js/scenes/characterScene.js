export default class CharacterScene extends Phaser.Scene {
    constructor() {
        super({ key: 'CharacterScene' });
    }

    preload() { 
        this.load.image('mulher1', 'assets/personagens/female_skin_character.png');
        this.load.image('homem1', 'assets/personagens/man_skin_character.png');
        this.load.image('homem2', 'assets/personagens/man2_skin_character.png');
        this.load.image('mulher2', 'assets/personagens/female2_skin_character.png');
    }

    create() {
        this.add.text(260, 50, 'Escolha seu Personagem', { fontSize: '32px', fill: '#ffffff' });

        const largura = 100;
        const altura = 160;

        
        let btnMulher1 = this.add.image(200, 250, 'mulher1').setDisplaySize(largura, altura).setInteractive();
        btnMulher1.on('pointerdown', () => {
            this.iniciarJogo('mulher1'); 
        });

       
        let btnHomem1 = this.add.image(350, 250, 'homem1').setDisplaySize(largura, altura).setInteractive();
        btnHomem1.on('pointerdown', () => {
            this.iniciarJogo('homem1'); 
        });

    
        let btnHomem2 = this.add.image(500, 250, 'homem2').setDisplaySize(largura, altura).setInteractive();
        btnHomem2.on('pointerdown', () => {
            this.iniciarJogo('homem2'); 
        });

       
        let btnMulher2 = this.add.image(650, 250, 'mulher2').setDisplaySize(largura, altura).setInteractive();
        btnMulher2.on('pointerdown', () => {
            this.iniciarJogo('mulher2'); 
        });
    }

    iniciarJogo(personagemEscolhido) {
      
        this.registry.set('personagem', personagemEscolhido);

       
        this.scene.stop('World');
        
       
        this.scene.start('World'); 
    }
}