function imprimirArvore(no, prefixo = "", ultimo = true) {
  console.log(
    prefixo +
      (ultimo ? "└── " : "├── ") +
      (no.tipo === "Numero" ? `${no.tipo} (${no.valor})` : no.tipo),
  );

  prefixo += ultimo ? "    " : "│   ";

  if (no.tipo === "Soma") {
    imprimirArvore(no.esquerda, prefixo, false);

    imprimirArvore(no.direita, prefixo, true);
  }
}

module.exports = imprimirArvore;
