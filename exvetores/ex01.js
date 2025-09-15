const prompt = require("prompt-sync")();
const vetor = [];

for (let index = 0; index < 10; index++) {
    const num = Number(prompt(`Digite o ${index+1}º número: `));
    vetor [index] = num;    
}
console.log(vetor)
console.log(vetor.slice().reverse());

