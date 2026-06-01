// Objeto

let carro = {
  marca: "Toyota",
  modelo: "Corola",
  ano: 2024,
  cor: "Prata",
  airbag: true,
  itens: ["abs", "4 portas", "step"],
};

// Acessar os valores das propriedades (chaves)

console.log(carro.marca);

console.log(carro["modelo"]);

carro.cor = "Azul";
console.log(carro);

carro.KmRodados = 15000;
console.log(carro);

let livro = {
  titulo: "Javascript para iniciantes",
  autor: "João Silva",
  ano: 2021,
  genero: "Programação",
};

console.log(livro.titulo);

livro.paginas = 300;

livro["idioma"] = "Português";
console.log(livro);

delete livro.idioma;
console.log(livro);
