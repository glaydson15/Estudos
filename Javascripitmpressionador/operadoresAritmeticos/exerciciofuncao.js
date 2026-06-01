// Resolução do Exercício 01

function media(prova01, prova02, prova03) {
  let mediafinal = (prova01 + prova02 + prova03) / 3;
  console.log(`a média desse aluno é ${mediafinal}`);
}
media(10, 6, 5);

//Resolução do Exercício 02

function media4(prova01, prova02, prova03) {
  const mediaDasNotas = (prova01 + prova02 + prova03) / 3;
  return mediaDasNotas;
}

function calcularMediaFinal(prova01, prova02, prova03, provapf) {
  const mediaSemPf = media4(prova01, prova02, prova03);
  const mediatotal = (mediaSemPf + provapf) / 2;
  console.log(`a média final final desse aluno é ${mediatotal}`);
}
calcularMediaFinal(10, 6, 5, 7);

// Resoluçao do Exercício 03

function converterParaFarenheint(temperaturaCelsius) {
  const temFarenheint = (9 / 5) * temperaturaCelsius + 32;
  console.log(`A temperatura em Farenheint é ${temFarenheint}°F`);
}

converterParaFarenheint(35);

// Resolução Exercício 04
// valor do imposto 8.875%, fazer a seguinte conversão
// 8.875 / 100 = 0.08875
// 0.08875 + 1 = 1.08875

function brunoTemQuePagarImposto(valorEtiqueta) {
  const valorComImposto = 1.008875 * valorEtiqueta;
  console.log(`o valor a ser pago é ${valorComImposto}`);
}
brunoTemQuePagarImposto(100);
