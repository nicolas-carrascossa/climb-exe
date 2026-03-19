class PuzzleLevel2Scene extends Phaser.Scene {
    constructor() {
        super({
          key: "puzzleLevel2Scene"
        });
    }

    init(data) {
    
  }

  create() {
    const textoZ1 = this.add.text(200, 280, "DADOS COMUNS", {
        fill: '#6e6bc6'
    }).setOrigin(0.5);
    const textoZ2 = this.add.text(200, 200, "DADOS COMUNS", {
        fill: '#6e6bc6'
    }).setOrigin(0.5);

    console.log('PuzzleLevel2Scene criada com dados:', this.dados);
    //this.cameras.main.setBackgroundColor('#1a1a2e');
    this.add.rectangle(0, 0, 900, 500, 0x000000, 0.88).setOrigin(0).setScrollFactor(0);

  }
}

export default PuzzleLevel2Scene