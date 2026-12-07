console.log("-------------------------------REDUCE-------------------------------")

// ------------------------------------------------------------
// NÍVEL 1: reduce básico (somar, contar, média)
// ------------------------------------------------------------

//=============soma simples======
//01

const numeros1 = [5, 10, 15, 20, 25];
const soma = numeros1.reduce((atual,acumulador)=>{
    return atual+acumulador
},0)

console.log(soma)

//=============contador com ternário======
//02

const numeros = [10, 5, 20, 8, 15];

const quantidade = numeros.reduce((contador,item) =>{
    return item>20 ? contador +1 : contador;
},0)
console.log(quantidade)

//=============média (reduce / length)======
//03

const notas = [5, 8, 3, 10, 7, 2, 9];

const media = notas.reduce((acc, item) =>{
    return acc + item
},0)/notas.length
console.log(media)

//=============soma de uma propriedade (preço)======
//04

const produto = [
    { nome: "Teclado", preco: 150, estoque: 10 },
    { nome: "Mouse", preco: 80, estoque: 0 },
    { nome: "Monitor", preco: 900, estoque: 5 },
    { nome: "Headset", preco: 250, estoque: 3 }
]
const total = produto.reduce((acumulador,item)=>{
    return item.preco + acumulador
},0)

//=============soma de uma propriedade (estoque)======
//05

const quantidadeEmEstoque = produto.reduce((acumulador,item)=>{
    return item.estoque + acumulador
},0)
console.log(quantidadeEmEstoque)

//=============soma de uma propriedade (mensalidade)======
//06

const matriculas = [
  { aluno: "Rafa", mensalidade: 300, ativa: true },
  { aluno: "Sara", mensalidade: 450, ativa: false },
  { aluno: "Tito", mensalidade: 350, ativa: true },
  { aluno: "Uma", mensalidade: 500, ativa: true }
];

const mensalidadeTotal = matriculas.reduce((acc,atual)=>{
  return acc+atual.mensalidade
},0)

console.log(mensalidadeTotal)


// ------------------------------------------------------------
// NÍVEL 2: reduce com cálculo no item (multiplicação e maior valor)
// ------------------------------------------------------------

//=============preço x estoque======
//07

const totalEstoque = produto.reduce((acumulador,item)=>{
    return item.preco * item.estoque +acumulador
},0)
console.log(totalEstoque)

//=============preço x quantidade======
//08

//Com reduce, calcule o valor total do estoque (preço × quantidade de cada produto, somados). Resultado esperado: 240.
const estoqueLoja = [
  { produto: "Lápis", preco: 2, qtd: 50 },
  { produto: "Borracha", preco: 3, qtd: 20 },
  { produto: "Régua", preco: 8, qtd: 10 }
];
const valorTotal = estoqueLoja.reduce((acc,atual)=>{
  return acc + (atual.preco * atual.qtd)

},0)
console.log(valorTotal)

//=============maior valor======
//09

const maiorVenda = produto.reduce((acumulador,item)=>{
        return item.preco>acumulador ? item.preco : acumulador
},0)
console.log(maiorVenda)


// ------------------------------------------------------------
// NÍVEL 3: array como acumulador (filtrar/transformar com reduce)
// ------------------------------------------------------------

//=============números pares======
//10

const numero = [10, 5, 20, 8, 15]

const numerosPares= numero.reduce((acumulador,item)=>{
   if(item % 2 === 0) {
        acumulador.push(item)
    }
    return acumulador
}, [])
console.log(numerosPares)

//=============pares x 2======
//11

const numerosParesMultiplos = numero.reduce((acumulador,item)=>{
   if(item % 2 === 0) {
        acumulador.push(item*2)
    }
    return acumulador
}, [])
console.log(numerosParesMultiplos)

//=============maiores que 20======
//12

const numeros20 = [10, 20, 15, 30, 20, 10, 40];
const maioresQue20 = numeros20.reduce((acumulador,item)=>{
    if(item>20){
        acumulador.push(item)
    }
    return acumulador
},[])
console.log(maioresQue20)

//=============valores únicos (includes)======
//13

const numeros2 = [1, 2, 2, 3, 4, 4, 5, 1, 3];
const numerosUnicos = numeros2.reduce((acumulador,item)=>{
    if(!acumulador.includes(item)){
        acumulador.push(item)
    }
    return acumulador
},[])
console.log(numerosUnicos )

//=============maiores que 10 x 2======
//14

const resultad = numeros.reduce((acumulador,item)=>{
  const atual = acumulador
  if(item > 10) {
    atual.push(item*2)
  }
  acumulador = atual
  return acumulador
},[])

//=============valores únicos (repetição da 13)======
//15

const numerosUnic = numeros.reduce((acumulador,item)=>{
  if(!acumulador.includes(item)) {
    acumulador.push(item)
  }
  return acumulador
},[])

//=============pares x 2 (repetição da 11)======
//16

const resulta = numeros.reduce((acumulador,item)=>{
  if(item %2 ===0) {
    acumulador.push(item*2)
  }
  return acumulador
},[])


// ------------------------------------------------------------
// NÍVEL 4: objeto como acumulador (contagem / frequência)
// ------------------------------------------------------------

//=============contar nomes repetidos======
//17

const nomes = ["Ana", "João", "Ana", "Pedro", "João", "Ana"];

const quantidadeNomes = nomes.reduce((acumulador,atual) =>{
    if (acumulador[atual]){
        acumulador[atual] +=1
    } else{
        acumulador[atual] =1
    }
    return acumulador
},{})
console.log(quantidadeNomes)

//=============contar respostas======
//18

//Com reduce, monte um objeto contando quantas vezes cada resposta aparece.
const respostas = ["sim", "nao", "sim", "talvez", "nao", "sim", "sim"];


const respostasTotais = respostas.reduce((acc,atual)=>{
  if(!acc[atual]){
    acc[atual] = 1
  }else{
    acc[atual] ++
  }
  return acc
},[])
console.log(respostasTotais)

//=============contar produtos por categoria======
//19

const produtos = [
    { nome: "Teclado", categoria: "Periférico", estoque: 10, preco: 150 },
    { nome: "Mouse", categoria: "Periférico", estoque: 15, preco: 80 },
    { nome: "Monitor", categoria: "Tela", estoque: 5,preco: 900 },
    { nome: "Headset", categoria: "Periférico", estoque: 8,preco: 250  },
    { nome: "TV", categoria: "Tela", estoque: 3,preco: 1250 },
    { nome: "Webcam", categoria: "Periférico",estoque: 5, preco: 300 }
];


const quantidadePorCategoria = produtos.reduce((acumulador,item)=> {
    if (acumulador[item.categoria]) {
         acumulador[item.categoria] += 1
    } else {
        acumulador[item.categoria] =1
    }
    return acumulador

},{})
console.log(quantidadePorCategoria)


// ------------------------------------------------------------
// NÍVEL 5: objeto como acumulador (somar valores por grupo)
// ------------------------------------------------------------

//=============total de valor por categoria======
//20

const venda = [
    { produto: "Teclado", categoria: "Periférico", valor: 150 },
    { produto: "Mouse", categoria: "Periférico", valor: 80 },
    { produto: "Monitor", categoria: "Tela", valor: 900 },
    { produto: "Headset", categoria: "Periférico", valor: 250 }
];
const totalPorCategoria = venda.reduce((acumulador, item) => {
    if (acumulador[item.categoria]) {
        acumulador[item.categoria] += item.valor
    } else {
        acumulador[item.categoria]= item.valor
    }
    return acumulador;
}, {});
console.log(totalPorCategoria)

//=============estoque por categoria======
//21

const estoquePorCategoria = produtos.reduce((acumulador,item)=>{
    if (acumulador[item.categoria]){
        acumulador[item.categoria]+= item.estoque
    } else{
        acumulador[item.categoria] = item.estoque
    }
    return acumulador
},{})
console.log(estoquePorCategoria)

//=============filter + reduce: km por motorista (só concluídas)======
//22

//Considerando apenas as viagens concluídas, monte um objeto com o total de km por motorista.

const viagens = [
  { motorista: "Vera", km: 120, concluida: true },
  { motorista: "Wagner", km: 80, concluida: false },
  { motorista: "Vera", km: 60, concluida: true },
  { motorista: "Xavier", km: 200, concluida: true },
  { motorista: "Wagner", km: 90, concluida: true }
];

const viagensConcluidas = viagens.filter((item)=>{
  return item.concluida
})
const kmTotal = viagensConcluidas.reduce((acc,atual)=>{
  if(!acc[atual.motorista]){
    acc[atual.motorista] = atual.km
  }else{
    acc[atual.motorista] += atual.km
  }
  return acc
},[])
console.log(kmTotal)


// ------------------------------------------------------------
// NÍVEL 6: objeto de resumo único (várias estatísticas em um só objeto)
// ------------------------------------------------------------

//=============soma, quantidade e maior nota======
//23

const alunos = [
    { nome: "Ana", turma: "A", nota: 8 }, //1 nota: 8, maior nota:8
    { nome: "João", turma: "B", nota: 7 },//1 nota 7, maior nota 7
    { nome: "Pedro", turma: "A", nota: 9 },//2 nota 9 , maior nota 9
    { nome: "Maria", turma: "B", nota: 6 },
    { nome: "Lucas", turma: "A", nota: 10 }
];

const resumoNotas= alunos.reduce((acumulador,item)=>{
  acumulador.soma += item.nota
  acumulador.quantidade += 1
  if (item.nota > acumulador.maiorValor){
    acumulador.maiorValor = item.nota
  }
  return acumulador
},{
  soma: 0,
  quantidade: 0,
  maiorValor: 0
})
console.log(resumoNotas)

//=============total, quantidade e acima de 200======
//24

const resumoProdutos = produtos.reduce((acumulador,item)=>{
  acumulador.total += item.preco
  acumulador.quantidade += 1
  if (item.preco > 200) {
    acumulador.acimaDe200 += 1
  }
  return acumulador
},{
    total: 0,
    quantidade:0,
    acimaDe200: 0
})
console.log(resumoProdutos)

//=============soma, maior e menor (Infinity)======
//25

const numeros6 = [10, 20, 15, 30, 25];
const resultado = numeros6.reduce((acumulador,item)=>{
    acumulador.soma +=item
    if ( item > acumulador.maior){
        acumulador.maior = item
    }
    if (item< acumulador.menor){
        acumulador.menor = item
    }
    return acumulador
},{
    soma: 0,
    maior:0,
    menor:Infinity
})

console.log(resultado)


// ------------------------------------------------------------
// NÍVEL 7: agrupar em arrays por categoria/vendedor
// ------------------------------------------------------------

//=============nomes por categoria (if/else)======
//26

const produtosPorCategoria = produtos.reduce((acumulador, item) => {
    if (acumulador[item.categoria]) {
        acumulador[item.categoria].push(item.nome)
    } else {
        acumulador[item.categoria] = [item.nome]
    }
    return acumulador
}, {})

//=============nomes por categoria (com ||)======
//27

const produtosPorCategori = produtos.reduce((acumulador,item)=>{
 const resumo = acumulador[item.categoria] || []
  resumo.push(item.nome)
  acumulador[item.categoria] = resumo
  return acumulador
},{})
console.log(produtosPorCategori)

//=============produtos por vendedor======
//28

const vendas = [
    { vendedor: "Ana", produto: "Teclado", valor: 100 },
    { vendedor: "João", produto: "Mouse", valor: 250 },
    { vendedor: "Ana", produto: "Monitor", valor: 300 },
    { vendedor: "Pedro", produto: "Teclado", valor: 150 },
    { vendedor: "João", produto: "Headset", valor: 100 },
    { vendedor: "Ana", produto: "Mouse", valor: 200 }
];

const produtosPorVendedor = vendas.reduce((acumulador,item)=>{
    const atual = acumulador[item.vendedor] || []
    atual.push(item.produto)

    acumulador[item.vendedor] = atual
    return acumulador
}, {})
console.log(produtosPorVendedor)

//=============nomes dos produtos caros por categoria======
//29

const produtosCarosCategoria = produtos.reduce((acumulador,item)=>{
    const atual = acumulador[item.categoria] ||[]

    if(item.preco > 200){
        atual.push(item.nome)
    }
    acumulador[item.categoria]= atual
    return acumulador
},{})

console.log(produtosCarosCategoria)

//=============objetos completos dos produtos caros por categoria======
//30

const produtosCarosPorCategoria = produtos.reduce((acumulador,item)=>{
    const atual = acumulador[item.categoria] || []
    if(item.preco>200){
        atual.push(item)
    }
    acumulador[item.categoria] = atual
    return acumulador
},{})
console.log(produtosCarosPorCategoria)


// ------------------------------------------------------------
// NÍVEL 8: objeto de objetos (resumo completo por grupo)
// ------------------------------------------------------------

//=============quantidade e total por categoria======
//31

const resumoCategorias = produtos.reduce((acumulador,item)=>{
    if( acumulador[item.categoria]){

        acumulador[item.categoria].quantidade += 1
        acumulador[item.categoria].total += item.preco
    }
    else{
        acumulador[item.categoria]= {
            quantidade: 1,
            total: item.preco
        }
    }
    return acumulador
},{})
console.log(resumoCategorias)

//=============quantidade e total por vendedor======
//32

const resumoVendedore = vendas.reduce((acumulador,item)=>{
    if (acumulador[item.vendedor]){
        acumulador[item.vendedor].quantidade+=1
        acumulador[item.vendedor].total += item.valor
    }
    else{
        acumulador[item.vendedor] ={
            quantidade: 1,
            total: item.valor
        }
    }

    return acumulador
},{})
console.log(resumoVendedore)

//=============quantidade, total e maior venda por vendedor (if/else)======
//33

const resumoVendedores = vendas.reduce((acumulador,item)=>{
    if (acumulador[item.vendedor]){
        acumulador[item.vendedor].quantidade +=1
        acumulador[item.vendedor].total += item.valor
        if (item.valor > acumulador[item.vendedor].maiorVenda ) {
        acumulador[item.vendedor].maiorVenda = item.valor
        }
    }
    else{
        acumulador[item.vendedor] ={
            quantidade: 1,
            total: item.valor,
            maiorVenda: item.valor
        }
    }
    return acumulador
},{})

console.log(resumoVendedores)

//=============resumo por turma (desafio sem if/else, usando ||)======
//34

//Desafio sem "If e else"
const resumoTurmas = alunos.reduce((acumulador,item)=>{
    const restumra = acumulador[item.turma] ||{ //a variavel vai ser dividida pela turma, se a turma tiver cadastrada ele atualiza se nao ele cria
        quantidade: 0,
        somaNota: 0,
        maiorNota: 0
    }
    restumra.quantidade +=1;
    restumra.somaNota += item.nota;
    if (item.nota > restumra.maiorNota) {
    restumra.maiorNota = item.nota};

    acumulador[item.turma] = restumra
    return acumulador

},{})
console.log(resumoTurmas)

//=============total e maior venda por vendedor (if !acumulador)======
//35

const resumoVendedor = vendas.reduce((acumulador,item)=>{
  if (! acumulador[item.vendedor]) {
    acumulador[item.vendedor] = {
    total: item.valor,
    maiorVenda: item.valor}
  } else {
    acumulador[item.vendedor].total += item.valor
  if(item.valor > acumulador[item.vendedor].maiorVenda) {
    acumulador[item.vendedor].maiorVenda = item.valor
  }}
  return acumulador
},{})
console.log(resumoVendedor)

//=============quantidade, total e acima de 200 por vendedor======
//36

const resumoVendedo = vendas.reduce((acumulador,item)=>{
  if (!acumulador[item.vendedor]) {
      acumulador[item.vendedor] = {
      quantidade: 0,
      total: 0,
      acimaDe200: 0}
  }
    acumulador[item.vendedor].quantidade += 1
    acumulador[item.vendedor].total += item.valor
    if(item.valor > 200) {
      acumulador[item.vendedor].acimaDe200 +=1
    }
    return acumulador

},{});
console.log(resumoVendedo)

//=============quantidade, soma e acima de 7 por turma======
//37

const resumoTurma = alunos.reduce((acumulador,item)=>{
  if(!acumulador[item.turma]) {
    acumulador[item.turma] ={
      quantidade: 0,
      somaNotas: 0,
      acimaDe7: 0
    }
  };

  acumulador[item.turma].quantidade +=1
  acumulador[item.turma].somaNotas += item.nota
  if(item.nota > 7){
    acumulador[item.turma].acimaDe7 +=1
  }
  return acumulador
},{})
console.log(resumoTurma)

//=============quantidade, total e maior venda por vendedor (com ||)======
//38

const resVendedores = vendas.reduce((acumulador,item)=>{
    const atual = acumulador[item.vendedor] || {
        quantidade:0,
        total: 0,
        maiorVenda: 0
    }
    atual.quantidade += 1
    atual.total += item.valor
    if (item.valor> atual.maiorVenda){
        atual.maiorVenda = item.valor
    }
    acumulador[item.vendedor] = atual
    return acumulador
}, {})

console.log(resVendedores)


// ------------------------------------------------------------
// EXTRA: exercícios com erro (para revisar)
// ------------------------------------------------------------

//=============resumo agrupado por número (com erros)======
//39

// OBS: aqui o acumulador é separado por "item" (cada número vira uma chave), então não resume o array inteiro.
// Além disso, "number.quantidade + 1" não altera nada (faltou o +=).
const resumo = numeros.reduce((acumulador,item)=>{
    const number = acumulador[item] || {
        soma: 0,
        quantidade: 0,
        maior: 0
    }
    number.soma += item
    number.quantidade + 1
    if (item > number.maior) {
        number.maior = item
    }
    acumulador[item] = number
    return acumulador
},{})
console.log(resumo)

//=============média dos valores maiores que 7 (com erros)======
//40

// OBS: "quantidade" é declarada dentro do if, então fica fora do alcance no return (gera ReferenceError).
// Além disso, "quantidade + 1" não altera nada e a divisão está dentro do reduce (acontece a cada item).
const mediaMaior7 = notas.reduce((acc,item)=>{
    if(item>7){
        const quantidade = 0
        acc += item
        quantidade + 1
    }
    return acc / quantidade
},0)

console.log(mediaMaior7)