/**4. Ler um vetor com 10 nomes de pessoas, após pedir que o usuário digite um nome qualquer de
pessoa. Escrever a mensagem “ACHEI”, se o nome estiver armazenado no vetor C ou “NÃO ACHEI”
caso contrário.*/
//por Murilo Röedel

const prompt = require("prompt-sync")();
colaboradores = [];

//cria a lista de colaboradores
for (let i = 0; i < 10; i++) {
    const lista = prompt(`Digite o nome do ${i + 1}º colaborador: `);
    colaboradores.push(lista);   
}
//Busca o nome do colaborador
let busca = prompt('Informe o nome de um colaborador: ')
if (colaboradores.includes(busca)) {
    console.log ("Achei")
}
else{
    console.log("Não achei")
}
