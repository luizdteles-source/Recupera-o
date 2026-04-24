// QUESTÃO 1 – CONTROLE DE ACESSOS
// Um sistema registrou os acessos ao site: [10,5,8,12,7]
// Mostre todos os valores no console e calcule o total de acessos.

let numeros = [10,5,8,12,7]

 for (let i = 0; i < numeros.length; i++) {
     console.log(numeros[i]);
 }

 let soma = 0;

 for (let i = 0; i < numeros.length; i++) {
    soma += numeros[i];
 }
 console.log(soma);
//////////////////////////////////////////////////////////////////////
// QUESTÃO 2 – DESCONTO
// Crie uma função que receba um valor e retorne o valor com 20% de desconto.
function aplicarDesconto(preco) {
    return preco * 0.8;
}

console.log("Preço com desconto:", aplicarDesconto(200));

////////////////////////////////////////////////////////////////////////////////
// QUESTÃO 3 – USUÁRIO
// Dado o objeto: nome: "João", idade: 30, cidade: "Porto Alegre"
// Mostre no console: Usuário João mora em Porto Alegre
const pessoa = {
    nome: "João",
    idade: 30,
    cidade:"Porto Alegre"
};
console.log("Usuario "+ pessoa.nome+" mora em "+pessoa.cidade);

//////////////////////////////////////////////////////////////////////////////
// QUESTÃO 4 – LISTA
// Dado o array: ["Lucas","Mariana","Pedro","Fernanda","Rafael"]
// Mostre o primeiro e o último elemento.
let lista2=["Lucas","Mariana","Pedro","Fernanda","Rafael"]
console.log("Primeiro:", lista2[0]);
console.log("Último:", lista2[4]);
//////////////////////////////////////////////////////////////////////////////////
// QUESTÃO 5 – BOTÃO
// Crie um botão que ao clicar mostre no console: Operação realizada com sucesso
///////////////////////////////////////////////////////////////////////////////////
// QUESTÃO 6 – FILTRO
// Dado o array: [50,120,300,80,200,30]
// Mostre apenas os valores maiores que 100.
let valores = [50, 120, 300, 80, 200, 30];

for (let i = 0; i < valores.length; i++) {
    if (valores[i] > 100) {
        console.log("valor maior que 100:", valores[i]);
    }
}
/////////////////////////////////////////////////////////////////////////////////////
// QUESTÃO 7 – TOTAL
// Dado o array: [500,200,150,100]
// Crie uma função que retorne o total dos valores.
function Total(valores) {
    let soma = 0;
    for (let i = 0; i < valores.length; i++) {
        soma += valores[i];
    }
    return soma;
}

console.log("Total:", Total( [500,200,150,100]));

/////////////////////////////////////////////////////////////////////////////////////
// QUESTÃO 8 – NOTAS
// Dado:
// {nome:"Lucas",nota:6}
// {nome:"Mariana",nota:9}
// {nome:"Pedro",nota:7}
// {nome:"Fernanda",nota:5}
// Mostre apenas quem tem nota maior ou igual a 7.
let alunosNotas = [
{nome:"Lucas",nota:6},
{nome:"Mariana",nota:9},
{nome:"Pedro",nota:7},
{nome:"Fernanda",nota:5},
];

for (let aluno of alunosNotas) {
    if (aluno.nota >= 7) {
        console.log("Aprovado:", aluno.nome);
    }
}
///////////////////////////////////////////////////////////////////////////////////////
// QUESTÃO 9 – INPUT
// Crie um input e um botão.
// Ao clicar, mostrar um alert com: Valor digitado: X

//////////////////////////////////////////////////////////////////////////////////
// QUESTÃO 10 – DOBRO
// Dado o array: [2,4,6,8]
// Crie um novo array com os valores dobrados.
let precos = [2,4,6,8];

let dobrados = precos.map(function (preco) {
    return preco * 2;
});

console.log("Dobrado:", dobrados);
