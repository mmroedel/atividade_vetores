/*2- Ler um vetor de 10 elementos. Crie um segundo vetor, com todos os elementos na ordem inversa,
ou seja, o último elemento passará a ser o primeiro, o penúltimo será o segundo e assim por diante.
Imprima os dois vetores.
por Murilo Roedel*/

const prompt = require('prompt-sync')();

const vetor = [];
const vetorTransformado = [];

for (let i = 0; i < 10; i++) {
    let num = parseInt(prompt(`Digite o ${i + 1}º número inteiro e positivo: `));
    vetor[i] = num;
}
for (let i = 0; i < 10; i++) {
    vetorTransformado[i] = vetor[9 - i];
}
console.log(vetor)
console.log(vetorTransformado)