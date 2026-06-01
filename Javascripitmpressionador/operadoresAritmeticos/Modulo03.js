let produto = 200;
let desconto = 40;
let imposto = 12;

console.log(produto - desconto + imposto);

let produto2 = 100;
let vendaProduto2 = 30;

console.log(produto2 + vendaProduto2);

let orcamento = 250;
let descontoOrcamento = 50;
let produtoOrcamento = 300;

console.log(produtoOrcamento - descontoOrcamento);
console.log(orcamento <= produtoOrcamento);

let produtoString = "20";
let produtoNumber = 20;
let ProdutoConvertido = Number(produtoString);
let Estoquefinal = produtoString === produtoNumber;

console.log(produtoString >= produtoNumber);

let produtoDisp = true;
let produtoEstoque = 10;
let produtoEstoqueMinimo = 15;

let quantidadeSuficienteEstoque = produtoEstoque >= produtoEstoqueMinimo;
let ProdutoQuantidadeSuficiente = produtoDisp && quantidadeSuficienteEstoque;

console.log(
  "o produto está disponivel e tem quantidade suficiente",
  ProdutoQuantidadeSuficiente
);
let ProdutoNOT = !produtoDisp;
console.log("O produto está indisponível", ProdutoNOT);
