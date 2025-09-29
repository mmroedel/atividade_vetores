/**5. Faça um programa que leia e monte dois vetores de números inteiros com 20 números cada. Depois
de montados gere um terceiro vetor formado pela diferença dos dois vetores lidos, um quarto vetor
formado pela soma dos dois vetores lidos e por último um quinto vetor formado pela multiplicação
dos dois vetores lidos. */
//por Murilo Röedel

const prompt = require("prompt-sync")();
vetor1 = [];
vetor2 = [];
vetor3 = [];
vetor4 = [];
vetor5 = [];

//preenchimento dos vetores 1 e 2
for (let i = 0; i < 20; i++) {
    let entrada = Number(prompt(`Digite o ${i + 1}º número do primeiro vetor: `));
    while (isNaN(entrada)) {
        console.log("Entrada inválida. Digite um número.");
        entrada = Number(prompt(`Digite o ${i + 1}º número do primeiro vetor: `));
    }
    vetor1.push(entrada);
}
for (let i = 0; i < 20; i++) {
    let entrada = Number(prompt(`Digite o ${i + 1}º número do segundo vetor: `));
    while (isNaN(entrada)) {
        console.log("Entrada inválida. Digite um número.");
        entrada = Number(prompt(`Digite o ${i + 1}º número do segundo vetor: `));
    }
    vetor2.push(entrada);
}
//Cálculos dos vetores (vetor 4)
for (let i = 0; i < 20; i++) {
    vetor3.push(vetor1[i] - vetor2[i])//diferença dos vetores (vetor 4)
    vetor4.push(vetor1[i] + vetor2[i])//soma dos vetores (vetor 4)
    vetor5.push(vetor1[i] * vetor2[i])//multipliação dos vetores (vetor 4)
}

console.log("Primeiro vetor: ")
console.log(vetor1)
console.log("Segundo vetor: ")
console.log(vetor2)
console.log("Terceiro vetor (diferença): ")
console.log(vetor3)
console.log("Quarto vetor (soma): ")
console.log(vetor4)
console.log("Quinto vetor (multiplicação): ")
console.log(vetor5)