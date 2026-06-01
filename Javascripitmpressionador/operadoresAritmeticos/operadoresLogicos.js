let idade = 20;
let codigoPromocional = true;

let idade2 = 15;

//Verificação se o usuário tem idade o suficiente e se tem o código Promocional

let PodeFazerLogin = idade >= 18 && codigoPromocional; // true
console.log(PodeFazerLogin);
let podeFazerLogin2 = idade2 >= 18 && codigoPromocional; // false

console.log(podeFazerLogin2);

//Operador "OR"

let loginOr = idade >= 18 || codigoPromocional; // true
let loginOr2 = idade2 >= 18 || codigoPromocional; //true;
console.log(loginOr);
console.log(loginOr2);

let Promocional = false;
console.log(idade2 >= 18 || Promocional); //false

// (NOT) inverte valor booleano

let perfilConfigurado = false;

//Verificação se o  perfil não está configurado;
let alerta = !perfilConfigurado;
console.log(alerta);
