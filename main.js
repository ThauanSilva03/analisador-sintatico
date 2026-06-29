const fs = require("fs");
const Parser = require("./parser");
const imprimirArvore = require("./arvore");

const linhas = fs.readFileSync("tokens.txt", "utf8").trim().split("\n");

const tokens = linhas.map((linha) => {
  const partes = linha.split(" ");

  return {
    tipo: partes[0],
    valor: partes[1],
  };
});

try {
  const parser = new Parser(tokens);

  const ast = parser.parse();

  console.log("Código aceito!\n");

  console.log("AST em JSON:\n");

  console.log(JSON.stringify(ast, null, 4));

  console.log("\nÁrvore Sintática:\n");

  imprimirArvore(ast);
} catch (e) {
  console.log("Erro de sintaxe:");

  console.log(e.message);
}
