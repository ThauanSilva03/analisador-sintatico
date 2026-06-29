const { Numero, Soma } = require("./ast");

class Parser {
  constructor(tokens) {
    this.tokens = tokens;
    this.pos = 0;
  }

  atual() {
    return this.tokens[this.pos];
  }

  consumir(tipo) {
    const token = this.atual();

    if (token.tipo !== tipo) {
      throw new Error(`Esperado ${tipo}, encontrado ${token.tipo}`);
    }

    this.pos++;

    return token;
  }

  parse() {
    let esquerda = this.numero();

    while (this.atual().tipo === "SOMA") {
      this.consumir("SOMA");

      const direita = this.numero();

      esquerda = new Soma(esquerda, direita);
    }

    this.consumir("EOF");

    return esquerda;
  }

  numero() {
    const token = this.consumir("NUMERO");

    return new Numero(token.valor);
  }
}

module.exports = Parser;
