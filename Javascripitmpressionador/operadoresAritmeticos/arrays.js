// Array
let lista = ["Banana", 23, true, "maçã"]; // indice 0

lista = ["banana", "maçã", "pera"];

console.log(lista);

lista[0] = "laranja";

console.log(lista[0]);
console.log(lista);

let lista01 = ["monitor", "teclado", "moouse"];
console.log(lista01[0]);
console.log(lista01[1]);
console.log(lista01[2]);

lista01[0] = "Webacam";

console.log(lista01);

lista01[3] = "Monitor";
console.log(lista01);

console.log(lista01.length); // Serve para verificar quantos itens existem na lista ou no programa

lista01.length = lista01.length - 2; // Exemplo de remover (retirar algum elemento sempre virá do final para frente
//console.log(lista01);

let matrizVendas = [
  [100, 200, 300],
  [400, 500, 50],
  [700, 400, 450],
];
console.log(matrizVendas);
console.log(matrizVendas[1]);
matrizVendas[1][2] = 500;
console.log(matrizVendas[1]);

let ResultadoLojaB =
  matrizVendas[1][0] + matrizVendas[1][1] + matrizVendas[1][2];
console.log(ResultadoLojaB);
