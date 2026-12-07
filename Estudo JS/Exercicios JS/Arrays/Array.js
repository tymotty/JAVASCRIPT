// ------------------------------------------------------------
// NÍVEL 1: Métodos básicos (push, pop, slice, splice, indexOf, includes)
// ------------------------------------------------------------

//=============push, pop======
//01

const frutasCesta = ["Maçã", "Banana"];
frutasCesta.push("uva");

const itemRemovido = frutasCesta.pop()

console.log(itemRemovido)

//=============slice, splice======
//02

const numeros = [10, 20, 30, 40, 50];

const parte = numeros.slice(1,3)
console.log(parte)

numeros.splice(3,4)
console.log(numeros)

//=============indexOf, includes======
//03

const cores = ["vermelho", "azul", "verde", "amarelo", "roxo"];

const posicaoVerde = cores.indexOf("verde")
const temRoxo= cores.includes("Roxo")
console.log(posicaoVerde)
console.log(temRoxo)


// ------------------------------------------------------------
// NÍVEL 2: Spread, unshift/shift, concat/join, sort
// ------------------------------------------------------------

//=============spread (...)======
//04

const listaA = [1, 2, 3];
const listaB = [4, 5, 6];

const combinada = [...listaA,...listaB];
const copiaA= [...listaA,99 ]

console.log(copiaA)
console.log(combinada)

//=============unshift, shift======
//05

const filaAtendimento = ["Carlos", "Beatriz"];

filaAtendimento.unshift("Ana")

const proximoAtendido = filaAtendimento.shift()

console.log(proximoAtendido)
console.log(filaAtendimento)

//=============concat, join======
//06

const ingredientes = ["farinha", "ovo", "leite"];
const extras = ["açúcar", "fermento"];

const receitaCompleta = ingredientes.concat(extras)


const receitaCompletaString = receitaCompleta.join(" - ")


console.log(receitaCompleta)
console.log(receitaCompletaString)

//=============sort======
//07

const number = [40, 5, 100, 25, 1];

number.sort((a,b) => b-a)
console.log(number)


// ------------------------------------------------------------
// NÍVEL 3: Combinando vários métodos básicos (exercícios de fixação)
// ------------------------------------------------------------

//=============push, indexOf, splice (dentro de função), includes, slice======
//08

const tarefas = ["Estudar", "Malhar", "Ler", "Cozinhar"];

tarefas.push("Descansar");
const posicaoLer = tarefas.indexOf("Ler");

function RemoverMalhar (tarefas){
    const posicaoMalhar = tarefas.indexOf("Malhar");
    const RemoverMalhar = tarefas.splice(posicaoMalhar,1);
};
RemoverMalhar(tarefas);
const estaCorrer = tarefas.includes("Correr");

const doisPrimeiros = tarefas.slice(0,2);

console.log(tarefas)
console.log(posicaoLer)
console.log(tarefas)
console.log(estaCorrer)
console.log(doisPrimeiros)

//=============unshift, push, indexOf, splice, includes, concat======
//09

const times = ["Grêmio", "Inter", "Palmeiras", "Flamengo"];

times.unshift("Corinthians")

times.push("Santos")

console.log(times.indexOf("Palmeiras"))


const posicaoInter = times.indexOf("Inter")
const removerInter = times.splice(posicaoInter,1)

console.log(times)

console.log(`Vasco Esta na lista:${times.includes("Vasco")}`)

const timesSerieA = ["Botafogo", "Fluminense"]

const todososTimes = times.concat(timesSerieA)


console.log(todososTimes)
console.log(times)
console.log(timesSerieA)

//=============unshift, push, indexOf, splice, includes, concat, slice negativo======
//10

const playlist = ["Rock", "Pop", "Jazz", "Eletrônica"];


playlist.unshift("Sertanejo")

playlist.push("Clássica")

console.log(playlist.indexOf("Jazz"))

const posicaoPop = playlist.indexOf("Pop")
const removePop = playlist.splice(posicaoPop,1)

console.log(playlist.includes("Funk"))

const playlist2 = ["Blues", "Reggae"]
const playlistCompleta = playlist.concat(playlist2)
console.log(playlistCompleta);




let ultimos3 = playlistCompleta.slice(-3) /*coloquei let pensando que caso fosse colocar mais musica entao o resultado ia mudar*/

console.log(playlist)
console.log(playlistCompleta)


// ------------------------------------------------------------
// NÍVEL 4: Iteração (filter, map, forEach)
// ------------------------------------------------------------

//=============filter, forEach======
//11

const temperaturas = [18, 25, 31, 12, 28, 35, 22];

const diasQuentes = temperaturas.filter((item)=>{
  return item>25
})
diasQuentes.forEach((item)=>{
  console.log(`Dia Quente: ${item}c`)
})

//=============map com condição (if/else)======
//12

//Use map para criar pontosBonus, somando 15 pontos em cada valor, mas sem passar de 100.
//Use forEach para exibir cada um como "Pontos: X".
const pontosJogo = [40, 75, 90, 120];

const pontosBonus = pontosJogo.map((item)=>{
  let ponto = item + 15
if (ponto > 100){
   return ponto = 100
} else {
  return ponto
}
})
console.log(pontosBonus)


// ------------------------------------------------------------
// NÍVEL 5: Array de objetos (filter + map + find)
// ------------------------------------------------------------

//=============objeto com array aninhado (apenas declarado)======
//13

const biblioteca = {
  nome: "Biblioteca Central",
  livros: [
    { titulo: "JS Avançado", ano: 2020, disponivel: true },
    { titulo: "Clean Code", ano: 2018, disponivel: false },
    { titulo: "SQL na Prática", ano: 2022, disponivel: true }
  ]
};

//=============filter, map, find (array de objetos)======
//14

const alunos = [
  { nome: "Ana", turma: "A", media: 8.2, ativo: true },
  { nome: "Bruno", turma: "B", media: 5.5, ativo: true },
  { nome: "Carla", turma: "A", media: 9.1, ativo: false },
  { nome: "Diego", turma: "B", media: 7.0, ativo: true },
  { nome: "Elisa", turma: "A", media: 6.8, ativo: true }
];


const nomesTurmaA = alunos
  .filter(item => item.ativo && item.turma === "A" && item.media >= 7)
  .map(item => item.nome);

const alunoAbaixo = alunos.find(item => item.ativo && item.media < 6);


// ------------------------------------------------------------
// NÍVEL 6: Arrays dentro de objetos (includes + filter + map + find)
// ------------------------------------------------------------

//=============filter, map, find, includes, ternário======
//15

const filmes = [
  { titulo: "Alfa", generos: ["acao", "drama"], nota: 8.1, assistido: true },
  { titulo: "Beta", generos: ["comedia"], nota: 6.4, assistido: false },
  { titulo: "Gama", generos: ["acao", "ficcao"], nota: 9.0, assistido: false },
  { titulo: "Delta", generos: ["drama"], nota: 7.5, assistido: true },
  { titulo: "Epsilon", generos: ["ficcao", "drama"], nota: 8.8, assistido: false }
];
const titulosFilmes = filmes
  .filter(filme => !filme.assistido && filme.nota > 8 && (filme.generos.includes("drama") || filme.generos.includes("ficcao")))
  .map(filme => filme.titulo);

console.log(titulosFilmes);


const filmeEspecial = filmes.find(filme => filme.assistido && filme.nota > 9);
const resultadoMensagem = filmeEspecial ? filmeEspecial.titulo : "Nenhum filme encontrado";
console.log(resultadoMensagem);

//=============filter, map, find, includes, toUpperCase, if/else======
//16

const livros = [
  { titulo: "Dom Casmurro", paginas: 250, lido: true, temas: ["romance", "classico"] },
  { titulo: "Clean Code", paginas: 420, lido: false, temas: ["programacao", "tecnico"] },
  { titulo: "O Hobbit", paginas: 310, lido: false, temas: ["fantasia", "aventura"] },
  { titulo: "Redes de Computadores", paginas: 600, lido: false, temas: ["tecnico", "redes"] },
  { titulo: "Memórias Póstumas", paginas: 200, lido: true, temas: ["romance", "classico"] }
];
//Monte um array com os títulos em maiúsculas dos livros não lidos que tenham o tema "tecnico" ou "fantasia" e mais de 300 páginas.
//Encontre o primeiro livro lido com mais de 300 páginas. Se não existir, exiba "Nenhum livro encontrado".

// 02.1 Filtrando e mapeando os títulos
const livrosFiltrados = livros
  .filter((item) => {return item.paginas > 300 && !item.lido && (item.temas.includes("tecnico") || item.temas.includes("fantasia"))})
  .map((item) => {return item.titulo.toUpperCase()})

// 2.2 Encontrando o primeiro livro lido com mais de 300 páginas
const livroIdeal = livros.find((item) => {
  return item.paginas > 300 && item.lido;
});

if (livroIdeal) {
  console.log(livroIdeal);
} else {
  console.log("Nenhum livro encontrado");
}


// ------------------------------------------------------------
// NÍVEL 7: Arrays aninhados (some dentro de filter)
// ------------------------------------------------------------

//=============filter, some, map, find======
//17

const pedidos = [
  { id: 1, cliente: "Nina", itens: [{ nome: "Mouse", preco: 80 }, { nome: "Teclado", preco: 150 }], pago: true },
  { id: 2, cliente: "Otto", itens: [{ nome: "Monitor", preco: 900 }], pago: false },
  { id: 3, cliente: "Pri", itens: [{ nome: "Cabo", preco: 20 }, { nome: "Hub", preco: 60 }], pago: true },
  { id: 4, cliente: "Quim", itens: [{ nome: "Notebook", preco: 3500 }], pago: true }
];
//Monte um array com o id dos pedidos pagos que tenham pelo menos um item com preço maior que 100. (Pense em qual método de array responde "existe algum item que...?". Você já viu um parecido.)
const idsPedidosPagos = pedidos
  .filter(pedido => pedido.pago && pedido.itens.some(item => item.preco > 100))
  .map(pedido => pedido.id);

console.log(idsPedidosPagos);

const pedidoOtto = pedidos.find(pedido => !pedido.pago && pedido.cliente === "Otto");

if (pedidoOtto) {
  console.log(pedidoOtto.id);
} else {
  console.log("Pedido não encontrado");
}




//-----------------------------------------------------------------
//                REVISAO DE CONTEUDOS DE JS: GERAL
//-----------------------------------------------------------------

//01 - Facil:  Ficha de livro
// 1. Crie um objeto "livro" com: titulo, autor, paginas e lido (false)
const livro = {
  titulo: "Shadow slave",
  autor: "Guiltythree",
  paginas: 3360,
  lido: false
};

// 2. Mostre no console o titulo usando PONTO
console.log(livro.titulo);

// 3. Mostre no console o autor usando COLCHETES
console.log(livro["autor"]); // Como é texto direto (não variável), usa-se aspas

// 4. Altere "lido" para true
livro.lido = true;

// 5. Adicione uma propriedade nova "genero"
livro.genero = "Fantasia";

// 6. Mostre o objeto inteiro no console
console.log(livro);


//02 - Médio: Conta bancária
// 1. Crie um objeto "conta" com: titular, saldo (100) e ativa (true)
const conta = {titular: "Timóteo", saldo: 100, ativa: true}

// 2. Crie uma variável "campo" com o texto "saldo"
const campo = "saldo"

// 3. Mostre o valor do saldo acessando pela variável "campo" (colchetes)
console.log(conta[campo])

// 4. Adicione ao objeto um método "depositar" que recebe um valor
//    e soma ao saldo usando this
conta.depositar = function(valor) {
  this.saldo
}

// 5. Adicione um método "resumo" que retorna a string:
//    "Titular: <nome> | Saldo: <saldo>"
conta.resumo = function() {
  return `Titular: ${this.titular} | Saldo: ${this.saldo}`;
};

// 6. Chame depositar(50) e depois mostre o resultado de resumo()
conta.depositar(50);
console.log(conta.resumo());




//03 - Difícil: Jogador de videogame
// 1. Crie um objeto "jogador" com: nome, vida (100), pontos (0)
const jogador = {nome:"tmotty", vida: 100, pontos:0}

// 2. Método "sofrerDano(valor)": diminui a vida, mas a vida nunca fica abaixo de 0
jogador = function sofrerDano(valor){
  if(jogador.vida > 0 ) {
    jogador.vida - valor
  }
}

// 3. Método "ganharPontos(valor)": soma nos pontos
jogador = function ganharPontos(valor){
  jogador.pontos + valor
}

// 4. Método "estaVivo()": retorna true se vida > 0, senão false
 

// 5. Método "status()": retorna um texto como
//    "<nome> - vida: X - pontos: Y - <vivo ou derrotado>"
//    (use estaVivo() dentro dele, via this)
// 6. Teste: ganharPontos(30), sofrerDano(70), mostre status(),
//    sofrerDano(50), mostre status()