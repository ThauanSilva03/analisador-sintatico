class Numero {
  constructor(valor) {
    this.tipo = "Numero";
    this.valor = valor;
  }
}

class Soma {
  constructor(esquerda, direita) {
    this.tipo = "Soma";
    this.esquerda = esquerda;
    this.direita = direita;
  }
}

module.exports = {
  Numero,
  Soma,
};
