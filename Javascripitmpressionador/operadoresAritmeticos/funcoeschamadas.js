// Chamadas de Funcoes

function ExibirDetalhes(nome, curso) {
  console.log("Professor: " + nome + " Curso: " + curso);
}

ExibirDetalhes("Lira", "Python");

function mensagem() {
  console.log("Imprimindo uma mensagem!");
}
mensagem();

// function nomeFuncao(PARÂMETRO) {instrução}
function soma(numero1, numero2) {
  console.log(numero1 + numero2);
}
// nomeFunction(Argumento) - chamada da função ( executa o bloc de instuções)

soma(10, 5);

function calcularPrecoTotal(precoUnitario, quantidade) {
  let total = precoUnitario * quantidade;
  console.log("O total da sua compra é: " + total);
}

let camiseta = 30;
let quantidadeItem = 3;

calcularPrecoTotal(camiseta, quantidadeItem);

// Retorno de uma função

let pedido = {
  id: 1254,
  name: "john",
  email: "john.lancherste@hotmail.com",
  lanche: 12,
  batatafrita: 6,
  suco: 4,
};

function enviarNotificacao(nome, idPedido, email) {
  // simulando um envio de um email
  console.log(
    `Enviando email para ${email} confirmando o pedido de número ${idPedido}`
  );
  console.log(`Mensagem: ${nome} pedido confirmado`);
  // não possui retorno explícito
}
enviarNotificacao(pedido.name, pedido.id, pedido.email);

// Função principal que irá calcular e retornar o valor do pedido

function processarPedido(id, item1, item2, item3) {
  let totalPedido = item1 + item2 + item3;
  console.log("Pedido: " + id + " Processado ");
  console.log(" o tal do pedido é: " + totalPedido);
  return totalPedido; //encerra nossa função
}

processarPedido(pedido.id, pedido.lanche, pedido.batatafrita, pedido.suco);

let retornoDaFuncao = processarPedido(
  pedido.id,
  pedido.lanche,
  pedido.batatafrita,
  pedido.suco
);

console.log(retornoDaFuncao + retornoDaFuncao);
