function saudacao(nome) {
  console.log(`olá ${nome}, bem vindo ao nosso site!`);
}
saudacao("Gabriel");
saudacao("marcell");
saudacao("frediel");
saudacao("alon");

//function

function nomeFuncao() {
  // instrucao
}

// mensagem para iniciar um cadastro
function enviarMensagem() {
  console.log("Para continuar voce precisa informar seu nome para cadastro!");
}

enviarMensagem();

//Cadastro para usuário

function cadastrar(nome, sobrenome) {
  console.log(`Olá, ${nome} ${sobrenome}, você foi cadastrado com sucesso!`);
}
cadastrar("Gabrie", "Glaydson");

// Operação matemáticas

function banco(deposito, saque) {
  let saldo = deposito - saque;
  return saldo;
}
banco(1000, 60);
console.log(banco(1000, 60));

//FUNÇÃO PRINCIPAL

function main() {
  enviarMensagem();
  cadastrar("gabriel", "sampaio");
  let saldo = banco(1000, 780);
  console.log(`O saldo atual da sua conta é de ${saldo} reais`);
}
main();

//

let pedido = {
  id: 1234,
  nome: "João",
  email,
};
