/**   3. Ler um vetor de 10 elementos inteiros e positivos. Criar um segundo vetor da seguinte forma: os
elementos de índice par receberão os respectivos elementos divididos por 2; os elementos de índice
ímpar receberão os respectivos elementos multiplicados por 3. Imprima os dois vetores. 
por Murilo Röedel
*/

const prompt = require("prompt-sync")();

let vetor = [];
let vetor2 = [];

for (let i = 0; i < 10; i++) {
    let element;
    do {
        element = parseInt(prompt(`Digite o ${i + 1}º número inteiro e positivo: `));
        if (element <=-0.0001 || isNaN(element)) {
            console.log("Número inválido. Digite novamente.");
        }
    } while (element < 0 || isNaN(element));
    vetor[i] = element;
}
for (let i = 0; i < 10; i++) {
    if (i%2===0) {
        vetor2[i] = vetor[i] / 2;
    } else {
        vetor2[i] = vetor[i] * 3;
    } };

console.log("Vetor original:", vetor);
console.log("Vetor modificado:", vetor2);
