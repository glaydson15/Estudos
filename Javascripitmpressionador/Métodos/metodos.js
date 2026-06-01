function saudacao(nome) {
  return `Olá, ${nome}`;
}
console.log(saudacao(`Ana`));

console.log(saudacao(`ana`));
console.log(saudacao(`paulo`));
console.log(saudacao(`josefina`));

const pessoa = {
  nome: "Ana",
  saudacao: function () {
    return `Olá, ${pessoa.nome}`;
  },
};
console.log(pessoa.saudacao());
