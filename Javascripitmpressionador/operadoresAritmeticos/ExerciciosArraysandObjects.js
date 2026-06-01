let produto = ["Mouse", "Teclado", "Monitor"];
console.log(produto[1]);

produto[2] = "Notebook";
console.log(produto);

let Clientes = ["Joao", "Gabriel", "Ana"];
Clientes[3] = "Marcel";
console.log(Clientes);
Clientes.length = Clientes.length - 1;
console.log(Clientes);

let produtoObj = {
  nome: "Gabriel",
  preço: 14,
  quantidade: 50,
};
console.log(produtoObj);

console.log(produtoObj.nome);

produtoObj.preço = 20;
console.log(produtoObj);

let venda = {
  nome: "Turam",
  produto: "Carro",
  valor: 1000,
};
venda.data = "12/01/2025";
delete venda.produto;

console.log(venda);

let estoque = ["Webcam", "Tablet", "mouse"];
let novoEstoque = [...estoque];

novoEstoque[2] = "Televisão";
console.log(novoEstoque);
console.log(estoque);

let funcionário = {
  nome: "Lucas",
  cargo: "Vendedor",
  salario: 3000,
};

let NovoFuncionario = { ...funcionário };
NovoFuncionario.cargo = "Gerente";
console.log(NovoFuncionario);
console.log(funcionário);
