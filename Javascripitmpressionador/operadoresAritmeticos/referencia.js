let listaA = [1, 2, 3];

let listaB = listaA;
listaB[0] = 99;

console.log(listaB);

let string = "Olá";
let mensagem = string;
mensagem = "Olá Bem Vindo";

console.log(mensagem);
console.log(string);

let ObjA = { nome: "Gabriel" };
let ObjB = ObjA;
ObjB.idade = 25;

console.log(ObjB);
console.log(ObjA);

let listaC = [...listaA];
console.log(listaC);
listaC[3] = 100;

console.log(listaC);
console.log(listaA);

let ObjC = { ...ObjA };
ObjC.CordeCabelo = "Castanho";

console.log(ObjC);
console.log(ObjA);
