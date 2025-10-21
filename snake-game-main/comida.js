class Comida {
    constructor(tamanho) {
        this.X = 0;
        this.Y = 0;
        this.tamanho = 20;
    }

    desenhar() {
        fill(255, 0, 0);
        rect(this.X, this.Y, this.tamanho, this.tamanho);
    }

    criar(widthTela, heightTela) {
        let cols = floor(widthTela / this.tamanho);
        let rows = floor(heightTela / this.tamanho);
        this.X = floor(random(cols)) * this.tamanho;
        this.Y = floor(random(rows)) * this.tamanho;
      }
    }