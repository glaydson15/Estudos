// Funções de Alta Ordem

// -  Recebem uma ou mais funções como argumento

function aplicarOperacao(x, operacao) {
  return operacao(x);
}
function dobrar(numero) {
  return numero * 2;
}
const resultado = aplicarOperacao(5, dobrar);
console.log(resultado);

// - Recebem uma função como resultado

function CriarIncrementador(incrimento) {
  return function (numero) {
    return numero + incrimento;
  };
}
const incrementoPor2 = CriarIncrementador(2);
console.log(incrementoPor2(5));
