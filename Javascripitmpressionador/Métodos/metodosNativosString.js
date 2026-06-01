// String - Sequência de Caracteres
let string = "Olá, Mundo!";

console.log(string.toUpperCase()); // Letras Maiúscula
console.log(string.toLocaleLowerCase()); // Letras minúsculas

//slice (start, end)
// console.log(string[5]);

console.log(string.slice(0, 5));
console.log(string.slice(-6)); // de trás para frente - inverso

//substring(start, end)
console.log(string.substring(0, 5));
// console.log(string.substring(-6)); // converter 0 = substring(0);
console.log(string.substring(7, 3)); // inverter esses valores (3, 7);
