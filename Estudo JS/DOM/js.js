//==================================================================
// ATIVIDADES DE DOM - ORGANIZADAS DO FÁCIL AO AVANÇADO
//==================================================================
// Índice:
//  1. Seleção de elementos
//  2. Texto e valores (textContent, value, innerHTML, trim)
//  3. classList
//  4. Atributos (get/set/removeAttribute)
//  5. Style
//  6. classList + atributos + texto combinados
//  7. Exercícios práticos (classList, atributos, style)
//  8. Eventos básicos
//  9. Eventos com forEach e delegação (event.target)
// 10. NodeList, forEach e seletores avançados
// 11. Criar e remover elementos
// 12. Lista de tarefas completa
// 13. Validação de formulários
// 14. Exercícios integrados
//==================================================================



//------------------------------------------------ 1. SELEÇÃO DE ELEMENTOS

//01 -> querySelector / querySelectorAll básicos
const mensagem1 = document.querySelector(".mensagem")

const acao = document.querySelector(".acao")
const descricoes = document.querySelectorAll(".descricao")

const precos = document.querySelectorall(".preco")
const comprar = document.querySelector("#comprar")
const botoes2 = document.querySelectorAll( "button")


//02 -> seleção dentro de um elemento (escopo)
const section = document.querySelector("section")
const produto1 = document.querySelectorAll("#produto")
const produtoSection = section.querySelectorAll(".produto")
const botao1 = document.querySelector(".botao") 



//------------------------------------------------ 2. TEXTO E VALORES

//01 -> textContent: alterar e ler
const titulo1 = document.querySelector("#titulo")
titulo1.textContent = "Minha loja"

const descricao = document.querySelector("#descricao")
descricao.textContent = "Confira nossos produtos"

const produto2 = document.querySelector("#produto")
console.log(produto2.textContent)


//02 -> getElementById + value
const nomeProduto = document.getElementById("nome").value

const mensagem2 = document.getElementById("mensagem")
mensagem2.textContent = "Produto pronto para cadastro"

const resultado  = document.getElementById("resultado")
resultado.textContent = "Produto selecionado: " + nomeProduto


//03 -> ler textContent e value
const tituloTexto = document.getElementById("titulo").textContent
console.log(tituloTexto)

const titulo1 = document.querySelector("#titulo")
titulo1.textContent = "Loja de tecnologia"

const mensagem4 = document.querySelector("#mensagem")
mensagem4.textContent = "Produto disponível!"

const produto3 = document.querySelector("#produto")
console.log(produto3.value)


//04 -> template string com textContent e value
const produto = document.querySelector("#produto")

const preco = document.querySelector("#preco")

const resultado = document.querySelector("#resultado")
resultado.textContent= `O ${produto.textContent} custa R$ ${preco.value}`


//05 -> innerHTML
const card = document.querySelector("#card")
card.innerHTML = "<h2>Teclado Gamer</h2> <p>Preço: R$ 250</p>"


//06 -> perfil do usuário (textContent + value + innerHTML)
const titulo = document.querySelector("#titulo")
titulo.textContent = "Meu perfil"

const infoUsuario = document.querySelector("#nome")
const nomeUsuario = infoUsuario.value
const mensagem = document.querySelector("#mensagem")
mensagem.textContent = `Bem-vindo, ${nomeUsuario}!`
const perfil = document.querySelector ("#perfil")
perfil.innerHTML = `<h2>Perfil do usuário</h2> <p>${nomeUsuario}</p>`


//07 -> Patrium: título, descrição e nome vindo do input
// 1. Selecione o h1 pelo id "tituloPagina" e guarde em uma variável
// 2. Troque o texto dele para "Bem-vindo ao Patrium"

// 3. Selecione o parágrafo pela classe "descricaoLoja" e guarde em uma variável
// 4. Troque o texto dele para "Organize suas finanças do seu jeito"

// 5. Selecione o input "campoNome" e o parágrafo "resultadoNome"
// 6. Leia o valor que está dentro do input
// 7. Coloque no parágrafo "resultadoNome" o texto: "Olá, Maria!"
//    (o nome deve vir do input, não escrito direto no código)

// Regras: use querySelector e textContent (sem innerHTML)
// Dica de nomes: use variáveis diferentes das de outros exercícios
//    para evitar conflito se estiver tudo no mesmo arquivo

const titulo = document.querySelector("#tituloPagina")
titulo.textContent = "Bem-vindo ao Patrium"

const descricao1 = document.querySelector(".descricaoLoja")
descricao1.textContent ="Organize suas finanças do seu jeito"

const campoNome = document.querySelector("#campoNome")
const resultadoNome = document.querySelector("#resultadoNome")
resultadoNome.textContent = `Olá, ${campoNome.value}!`


//08 -> textContent, value e innerHTML juntos
const titulo = document.querySelector("#titulo")
const mensagem = document.querySelector("#mensagem")
const nome6 = document.querySelector("#nome")
const resultado = document.querySelector("#resultado")

// 1. Mostre o texto do título no console.
console.log(titulo.textContent)
// 2. Mostre o conteúdo atual da mensagem.
console.log(mensagem.textContent)
// 3. Altere o título para "Gerenciamento de usuários"
// utilizando textContent.
titulo.textContent = "Gerenciamento de usuários"
// 4. Altere a mensagem para "Sistema atualizado com sucesso!"
// utilizando textContent.
mensagem.textContent ="Sistema atualizado com sucesso!"
// 5. Mostre o valor do input nome no console.
console.log(nome6.value)
// 6. Altere o valor do input para "Maria Oliveira".
nome6.value = "Maria Oliveira"
// 7. Insira dentro de resultado um conteúdo HTML contendo:
// - Um h2 com o texto "Usuário cadastrado".
// - Um p com o texto "Cadastro realizado com sucesso!".
// Utilize innerHTML.
resultado.innerHTML = "<h2>Usuário cadastrado</h2> <p>Cadastro realizado com sucesso!</p>"


//09 -> trim() + validação simples + innerHTML
const nomeProduto1 = document.querySelector("#nomeProduto")
const precoProduto = document.querySelector("#precoProduto")
const mensagem = document.querySelector("#mensagem")
const resultado = document.querySelector("#resultado")

// 1. Capture o nome e o preço dos inputs.
const nome7 = nomeProduto1.value
const preco7 = precoProduto.value

// 2. Utilize trim() para remover os espaços
// desnecessários do nome e do preço.
const nomeLimpo = nome7.trim()
const precoLimpo = preco7.trim()

// 3. Verifique se algum dos campos está vazio.
if (nomeLimpo === "" || precoLimpo === "") {
  // 4. Caso algum campo esteja vazio:
  // - Mostre "Preencha todos os campos!" em mensagem
  // utilizando textContent.
  // - Não gere o cadastro.
  mensagem.textContent = "Preencha todos os campos!"
} else {
  // 5. Caso os campos estejam preenchidos:
  // - Limpe a mensagem anterior.
  // - Utilize innerHTML para inserir:
  //   Um h2 com o nome do produto.
  //   Um p com o preço do produto.
  mensagem.textContent = ""
  resultado.innerHTML = `
    <h2>${nomeLimpo}</h2>
    <p>${precoLimpo}</p>
  `

  // 6. Após cadastrar, limpe os dois inputs
  // utilizando value.
  nomeProduto1.value = ""
  precoProduto.value = ""
}



//------------------------------------------------ 3. CLASSLIST

//01 -> remove e add
const status1 = document.querySelector("#status")

status1.classList.remove("inativo")
status1.classList.add("ativo")


//02 -> contains
const mensagem = document.querySelector("#mensagem")
let temSucesso = mensagem.classList.contains("sucesso")
console.log(temSucesso)


//03 -> contains dentro de um if
const status2 = document.querySelector("#status")

if (status.classList.contains("inativo")) {
  status.classList.remove("inativo")
  status.classList.add("ativo")
}



//------------------------------------------------ 4. ATRIBUTOS

//01 -> getAttribute, setAttribute e removeAttribute (email)
console.log(email.getAttribute("placeholder"))

email.setAttribute("placeholder", "Informe seu e-mail profissional")

const email1 = document.querySelector("#email");
email1.removeAttribute("disabled");


//02 -> getAttribute e setAttribute (senha)
const senha = document.querySelector("#senha");
console.log(senha.getAttribute("type"));

const senha1 = document.querySelector("#senha");
senha1.setAttribute("type", "text");


//03 -> removeAttribute no botão
const botao2 = document.querySelector("#enviar");
botao2.removeAttribute("disabled");



//------------------------------------------------ 5. STYLE

//01 -> mudar a cor do texto
const mensagem = document.querySelector("#mensagem");
mensagem.style.color = "green";



//------------------------------------------------ 6. CLASSLIST + ATRIBUTOS + TEXTO COMBINADOS

//01 -> mensagem de sucesso (classList + textContent + removeAttribute)
const mensagem = document.querySelector("#mensagem");
mensagem.classList.remove("erro")
mensagem.classList.add("sucesso")
mensagem.textContent = "E-mail válido!"
const email = document.querySelector("#email")
email.removeAttribute("disabled")


//02 -> botão e status
const botao3 =  document.querySelector("#botao")
botao3.classList.remove("desativado")
botao3.classList.add("ativo")
botao3.textContent = "Desativado"
const status = document.querySelector("#status")
status.textContent= "Sistema ativado"


//03 -> toggle
const botao4 =  document.querySelector("#botao")

botao4.classList.toggle("ativo")
botao4.classList.toggle("desativado")


//04 -> ligar o sistema (classList + textContent + atributo)
const status = document.querySelector("#status")
const botao5 =  document.querySelector("#botao")

status.classList.remove("inativo")
status.classList.add("ativo")
status.textContent = "Sistema ligado"//Da pra fazer assim?

botao5.removeAttribute("disabled")
botao5.textContent = "Desativar sistema"



//------------------------------------------------ 7. EXERCÍCIOS PRÁTICOS (CLASSLIST, ATRIBUTOS, STYLE)

//01 -> Favoritar e desativar produto
// SELETORES
const titulo = document.querySelector("#titulo")
const produto5 = document.querySelector("#produto")
const nome5 = document.querySelector("#nome")
const botaoFavoritar = document.querySelector("#favoritar")
const botaoDesativar = document.querySelector("#desativar")
// 1. FAVORITAR PRODUTO
// Ao clicar em Favoritar:
// - Adicione a classe "favorito" ao elemento produto.
// - Altere o texto do botão para "Remover dos favoritos".
// - Se clicar novamente, remova a classe e restaure o texto original.

botaoFavoritar.addEventListener("click", function(){
    if (!produto5.classList.contains("favorito")){
        produto5.classList.toggle("favorito")
        botaoFavoritar.textContent ="Remover dos favoritos"
        produto5.style.opacity = "0.5"
    }else{
        produto5.classList.toggle("favorito")
        botaoFavoritar.textContent ="Favoritar"
        produto5.style.opacity = "1"
    }
})

// 2. DESATIVAR PRODUTO
// Ao clicar em Desativar:
// - Adicione o atributo "disabled" ao botãoFavoritar usando setAttribute().
// - Altere o texto do botãoDesativar para "Produto desativado".

botaoDesativar.addEventListener("click", function(){
        if (botaoFavoritar.getAttribute("disabled") !== null) {
        botaoFavoritar.removeAttribute("disabled")
        botaoDesativar.textContent = "Desativar produto"

    } else {
        botaoFavoritar.setAttribute("disabled", "")
        botaoDesativar.textContent = "Produto desativado"
    }
})

// 3. VERIFICAR ATRIBUTOS
// - Utilize getAttribute() para verificar o atributo "disabled".
// - Utilize removeAttribute() para reativar o botãoFavoritar.
// - Implemente também a possibilidade de reativar o produto.


//02 -> Atributos do e-mail (enunciado, ainda sem código)
const email6 = document.querySelector("#email")
const botaoEnviar = document.querySelector("#enviar")

// 1. Utilize setAttribute() para adicionar o atributo required ao input.

// 2. Altere o placeholder para "Informe seu e-mail".

// 3. Utilize getAttribute() para obter o valor do placeholder
// e armazene o resultado em uma variável.

// 4. Utilize getAttribute() para verificar se o atributo required existe.
// Armazene o resultado em outra variável.

// 5. Exiba os dois resultados utilizando console.log().


//03 -> Seletores de usuário (só seleção)
const usuario = document.querySelector("#usuario")
const confirmar = document.querySelector("#confirmar")


//04 -> Favoritar com status
const produto8 = document.querySelector("#produto")
const favoritar = document.querySelector("#favoritar")
const status = document.querySelector("#status")

favoritar.addEventListener("click", function() {

    // 1. Verifique se o produto já possui a classe "favorito".
    if(!produto8.classList.contains("favorito")){
        // 2. Se não possuir:
        // - Adicione a classe "favorito".
        produto8.classList.add("favorito")
        // - Altere o texto do botão para "Remover dos favoritos".
        favoritar.textContent ="Remover dos favoritos"
        // - Atualize o status para "Este produto é favorito."
        status.textContent ="Este produto é favorito."
    }else{
        // 3. Se já possuir:
        // - Remova a classe "favorito".
        produto8.classList.remove("favorito")
        // - Altere o texto do botão para "Adicionar aos favoritos".
        favoritar.textContent ="Adicionar aso favoritos"
        // - Atualize o status para "Este produto não é favorito."
        status.textContent ="Este prodoto nao é favorito"
    }
})


//05 -> Disponibilidade do produto
const produto4 = document.querySelector("#produto")
const disponibilidade = document.querySelector("#disponibilidade")
const mensagem = document.querySelector("#mensagem")

disponibilidade.addEventListener("click", function() {

    // 1. Verifique se o botão possui o atributo "disabled".
    if(disponibilidade.classList.contains("disabled")){
        // 2. Se possuir:
        // - Remova o atributo "disabled".
        disponibilidade.classList.remove("disabled")
        // - Adicione a classe "disponivel" ao produto.
        produto4.classList.add("disponivel")
        // - Altere o texto do botão para "Disponível".
        disponibilidade.textContent = "Disponível"
        // - Atualize a mensagem para "Produto disponível.".
        mensagem.textContent = "Produto Disponível"
    }else {
        // 3. Se não possuir:
        // - Adicione o atributo "disabled".
        disponibilidade.classList.add("disabled")
        // - Remova a classe "disponivel".
        produto4.classList.remove("disponivel")
        // - Altere o texto do botão para "Indisponível".
        disponibilidade.textContent="Indisponível"
        // - Atualize a mensagem para "Produto indisponível.".
        mensagem.textContent ="Produto indisponível."
    }

    if(disponibilidade.classList.contains("disponível")){
        // 4. Quando estiver disponível, altere a cor do texto
        // da mensagem para verde usando element.style.
         
    }

    // 5. Quando estiver indisponível, altere a cor
    // do texto da mensagem para vermelho.

})


//06 -> Controle de disponibilidade com dois produtos (enunciado, ainda sem código)
const produto7 = document.querySelector("#produto1");
const produto6 = document.querySelector("#produto2");

const status3 = produto1.querySelector(".status");
const status4 = produto2.querySelector(".status");

const comprar1 = produto1.querySelector(".btn-comprar");
const comprar2 = produto2.querySelector(".btn-comprar");

const alterar1 = produto1.querySelector(".btn-status");
const alterar2 = produto2.querySelector(".btn-status");


// EXERCÍCIO 1 — CONTROLE DE DISPONIBILIDADE

// 1. Inicialmente, o produto1 deve ficar indisponível.

// - Adicione a classe "indisponivel" ao produto1.
// - Desabilite seu botão de compra utilizando disabled.
// - Altere o texto do status para "Produto indisponível".
// - Altere a cor do texto do status para vermelho.
// - Altere a opacidade do produto para 0.5.


// 2. O produto2 deve permanecer disponível.

// - Garanta que o botão de compra esteja habilitado.
// - O status deve exibir "Produto disponível".


// 3. Crie uma função para alterar a disponibilidade do produto1.

// Quando chamada:
// - Se estiver indisponível, torne-o disponível.
// - Remova a classe "indisponivel".
// - Habilite o botão de compra.
// - Atualize a mensagem para "Produto disponível".
// - Altere a cor do status para verde.
// - Restaure a opacidade para 1.

// Caso esteja disponível:
// - Adicione a classe "indisponivel".
// - Desabilite o botão de compra.
// - Atualize a mensagem para "Produto indisponível".
// - Altere a cor do status para vermelho.
// - Altere a opacidade para 0.5.


// 4. Faça o botão alterar1 executar essa função ao ser clicado.



//------------------------------------------------ 8. EVENTOS BÁSICOS

//01 -> click simples
const resultado1 = document.querySelector("#resultado")
const botao =  document.querySelector("#botao")
botao.addEventListener("click", function(){
    resultado1.textContent= "Olá! Evento executado com sucesso."
})


//02 -> contador de cliques
let clicou = 0
const botao5 = document.querySelector("#botao")
const contador =  document.querySelector("#contador")
botao5.addEventListener("click", function(){
    clicou ++
    contador.textContent=`Você clicou ${clicou} vezes`
})


//03 -> contador com botão de adicionar e zerar
const botaoAdd = document.querySelector("#adicionar")
const botaoZerar = document.querySelector("#zerar")
const contador1 =  document.querySelector("#contador")
let contagem = 0
botaoAdd.addEventListener("click",function(){
    contagem ++
    contador1.textContent = `Contagem: ${contagem}`

})
botaoZerar.addEventListener("click", function(){
    contagem = 0
    contador1.textContent = `Contagem: ${contagem}`

})


//04 -> evento change (select)
const curso = document.querySelector("#curso")
const resultado2 = document.querySelector("#resultado")
curso.addEventListener("change", function(){
    resultado2.textContent = `Curso Selecionado: ${curso.value}`
})


//05 -> click lendo o valor de um input
const nome1 = document.querySelector("#nome")
const botao6 = document.querySelector("#botao")
const resultado3 = document.querySelector("#resultado")
botao6.addEventListener("click", function(){
     resultado3.textContent = `Nome confirmado: ${nome1.value}`
})


//06 -> evento submit com preventDefault
const formulario = document.querySelector("#formulario")
const nome2 = document.querySelector("#nome")
const resultado4 = document.querySelector("#resultado")
formulario.addEventListener("submit", function(){
    event.preventDefault();

    resultado4.textContent = `Cadastro recebido: ${nome2.value}`
})


//07 -> submit com validação de campo vazio
const formulario1 = document.querySelector("#formulario")
const nome3 = document.querySelector("#nome")
const resultado5 = document.querySelector("#resultado")
formulario1.addEventListener("submit", function(event){
    event.preventDefault()
    if(nome3.value === ""){
        resultado5.textContent= "Por favor, digite seu nome."
    }else {
        resultado5.textContent= `Cadastro recebido: ${nome3.value} `
    }
})


//08 -> click em lista de produtos (event.target)
const produtos = document.querySelector("#produtos")
const resultado6 = document.querySelector("#resultado")
produtos.addEventListener("click", function(event){
    resultado6.target.textContent= `Produto Selecionado ${produtos.value}`
})


//09 -> click com saudação
const resultado7 = document.querySelector("#resultado")
const botao7= document.querySelector("#botao")
const nome = document.querySelector("#nome")
botao7.addEventListener("click", function(){
    resultado7.textContent = `Olá, ${nome.value}! `
})


//10 -> evento input (tempo real)
const resultado8= document.querySelector("#resultado")
const preco1 = document.querySelector("#preco")
preco1.addEventListener("input", function(){
    resultado8.textContent = `Preco digitado: R$ ${preco1.value}`
})


//11 -> evento change (linguagem)
const resultado9= document.querySelector("#resultado")
const linguagem2 = document.querySelector("#linguagem")
linguagem2.addEventListener("change", function(){
    resultado9.textContent = `Linguagem escolhida: ${linguagem2.value}`
})


//12 -> verificar maioridade
const resultado10 = document.querySelector("#resultado")
const idade = document.querySelector("#idade")
const botao8 = document.querySelector("#verificar")
botao8.addEventListener("click", function(){
    if(idade.value>=18){
        resultado10.textContent = 'Você é maior de idade'
    }
    else {
        resultado10.textContent = "Você é menor de idade"
    }
})


//13 -> submit com boas-vindas
const resultado11 = document.querySelector("#resultado")
const formulario2 = document.querySelector("#formulario")
const nome4= document.querySelector("#nome")

formulario2.addEventListener("submit", function(event){
    event.preventDefault()
    resultado11.textContent = `Bem-vindo, ${nome4.value}!`
} )



//------------------------------------------------ 9. EVENTOS COM FOREACH E DELEGAÇÃO (event.target)

//01 -> forEach com addEventListener em cada botão
const botoes = document.querySelectorAll("button")
const resultado12 = document.querySelector("#resultado")

botoes.forEach(function(botao) {
    botao.addEventListener("click", function(event) {
        resultado12.textContent = `Curso selecionado: ${event.target.textContent}`
    })
})


//02 -> delegação de eventos (um único listener na div)
//Selecione #cursos e #resultado.
//Use apenas um addEventListener("click", ...), registrado na div.
//Use event.target.textContent para mostrar o curso selecionado.
//Não use querySelectorAll() nem forEach().

const cursos = document.querySelector("#cursos")
const resultado14 = document.querySelector("#resultado")

cursos.addEventListener("click", function(event){
  resultado14.textContent =   event.target.textContent
})


//03 -> produtos disponíveis (forEach + click)
const titulo7 = document.querySelector("#titulo")
const botoesProdutos = document.querySelectorAll(".produto")
const descricao10 = document.querySelector("#descricao")

titulo7.textContent = "Produtos disponíveis"


botoesProdutos.forEach((item) =>{
  addEventListener("click",function(){
    descricao10.textContent = `Produto selecionado: ${item.textContent}`
  })
})



//------------------------------------------------ 10. NODELIST, FOREACH E SELETORES AVANÇADOS

//01 -> forEach no console
const titulo = document.querySelector("#titulo")
const produtos7 = document.querySelectorAll(".produto")
const botao9= document.querySelector("#cadastrar")

// 1. Mostre o texto do título no console.
console.log(titulo.textContent)
// 2. Mostre a quantidade de produtos encontrados.
console.log(produto7.length)
// 3. Mostre o texto do botão no console.
console.log(botao9.textContent)
// 4. Utilize forEach() para mostrar o nome
// de cada produto no console.
produtos7.forEach((item)=>{
    console.log(item.querySelector("h2").textContent)
})


//02 -> seletores com data-attribute
const funcionarios = document.querySelectorAll(".funcionario")
const funcionariosAtivos = document.querySelectorAll('.funcionario[data-status="ativo"]')
const funcionariosInativos = document.querySelectorAll('.funcionario[data-status="inativo"]')

// 1. Mostre a quantidade total de funcionários.
console.log(funcionarios.length)
// 2. Mostre a quantidade de funcionários ativos.
console.log(funcionariosAtivos.length)
// 3. Mostre a quantidade de funcionários inativos.
console.log(funcionariosInativos.length)
// 4. Utilize forEach() para percorrer todos os funcionários
// e mostrar o nome e a profissão de cada um.
funcionarios.forEach((item)=>{
    console.log(item.querySelector("h2").textContent)
    console.log(item.querySelector("p").textContent)
})
// 5. Utilize forEach() para mostrar somente os nomes
// dos funcionários ativos.
funcionariosAtivos.forEach((item)=>{
    console.log(item.querySelector("h2").textContent)
})


//03 -> seletores combinados, :not() e escopo
const equipe = document.querySelector("#equipe")

const funcionarios1 = equipe.querySelectorAll(".funcionario")

const desenvolvedoresAtivos = equipe.querySelectorAll(
    '.funcionario[data-area="desenvolvimento"][data-status="ativo"]'
)

const funcionariosNaoInativos = equipe.querySelectorAll(
    '.funcionario:not([data-status="inativo"])'
)

const suporte = equipe.querySelectorAll(
    '.funcionario[data-area="suporte"]'
)

// 1. Mostre a quantidade total de funcionários.
console.log(funcionarios1.length)
// 2. Mostre a quantidade de desenvolvedores ativos.
console.log(desenvolvedoresAtivos.length)
// 3. Utilize forEach() para mostrar o nome e o cargo
// de cada desenvolvedor ativo.
desenvolvedoresAtivos.forEach((item)=>{
    console.log(item.querySelector("h2").textContent)
    console.log(item.querySelector("p").textContent)
})
// 4. Utilize forEach() para mostrar os nomes
// dos funcionários que não estão inativos.
funcionariosNaoInativos.forEach((item)=>{
    console.log(item.querySelector("h2").textContent)
})
// 5. Utilize forEach() para mostrar o nome
// e o cargo de cada funcionário da área de suporte.
suporte.forEach((item)=>{
    console.log(item.querySelector("h2").textContent)
    console.log(item.querySelector("p").textContent)
})


//04 -> forEach com index e classList
// 1. Selecione TODOS os elementos com a classe "itemGasto" e guarde em uma variável
// 2. Mostre no console quantos itens foram encontrados
const itensGastos = document.querySelectorAll(".itemGasto")
console.log(itensGastos.length)

// 3. Percorra todos os itens com forEach e coloque o número da posição
//    antes do texto. Exemplo: "1 - Mercado", "2 - Internet", "3 - Transporte"
//    (use o texto que já existe no item, não reescreva os nomes)


itensGastos.forEach((item, index)=>{
    if(item.textContent === "Internet"){
        item.classList.add("destaque")}
    item.textContent = `${index +1} - ${item.textContent}`
    console.log(`${index} - ${item.textContent}`)
})

// 4. Adicione a classe "destaque" apenas no item que tiver o texto
//    que começa com "Internet" (no texto original, antes de você numerar)
//    Dica: pense na ordem das operações dentro do forEach

// 5. Selecione o parágrafo "contadorGastos" e escreva nele:
//    "Total de gastos: 3" (o número deve vir da quantidade de itens, não escrito direto)
const contadorGastos = document.querySelector("#contadorGastos")
contadorGastos.textContent =`Total de gastos:${itensGastos.length}`
// Regras: use querySelectorAll, forEach, textContent e classList
// Use nomes de variáveis diferentes dos do exercício anterior



//------------------------------------------------ 11. CRIAR E REMOVER ELEMENTOS

//01 -> createElement + append (um item)
const lista = document.querySelector("#produtos")
const produto0 = document.createElement("li")
produto0.textContent="Teclado"
lista.append(produto6)


//02 -> append de vários itens de uma vez
const lista1 = document.querySelector("#produtos")

const produtoTeclado = document.createElement("li")
produtoTeclado.textContent="Teclado"
const produtoMouse = document.createElement("li")
produtoMouse.textContent="Mouse"
const produtoMonitor = document.createElement("li")
produtoMonitor.textContent="Monitor"

lista1.append(produtoTeclado, produtoMouse, produtoMonitor)


//03 -> remove()
const sql = document.querySelector("#tarefa2")
sql.remove()


//04 -> adicionar tarefa pelo botão
const tarefa = document.querySelector("#tarefa")
const botaoADD = document.querySelector("#adicionar")
const lista2 = document.querySelector("#lista")

botaoADD.addEventListener("click", function() {
    const tarefaAdd = document.createElement("li")
    tarefaAdd.textContent = tarefa.value
    lista2.append(tarefaAdd)
})


//05 -> adicionar tarefa com contador
const titulo11 = document.querySelector("#titulo")
const inputTarefa = document.querySelector("#tarefa")
const botaoAdicionar = document.querySelector("#adicionar")
const lista8 = document.querySelector("#lista")
const contador6 = document.querySelector("#contador")

botaoAdicionar.addEventListener("click", function(){
    if(inputTarefa.value.trim() !== ""){
        const tarefa2 = document.createElement("li")
        tarefa2.textContent = inputTarefa.value
        lista8.append(tarefa2)
        contador6.textContent = `Tarefas: ${lista8.children.length}`
        inputTarefa.value = ""
    } 
})


//06 -> cadastrar produto (criar elemento + validação + limpar campos)
const produto9 = document.querySelector("#produto")
const preco9 = document.querySelector("#preco")
const cadastrar = document.querySelector("#cadastrar")
const resultado = document.querySelector("#resultado")
const erro = document.querySelector("#erro")

// 1. Adicione um evento de clique ao botão.
cadastrar.addEventListener("click", function(){
    // 2. Capture o nome do produto e o preço digitados.
    
    // 3. Utilize trim() para remover espaços desnecessários
    // do início e do final do nome.
    const nomeProduto = produto9.value.trim()
    const valorPreco = preco9.value
    if(nomeProduto === "" || valorPreco ===""){
        // 4. Se algum dos campos estiver vazio, mostre
        // uma mensagem de erro utilizando textContent.
        erro.textContent ="Erro, campos nao preenchidos "
    } else {
        // 5. Caso estejam preenchidos, crie um elemento HTML
        // contendo o nome e o preço do produto.
        const PrecoProduto = document.createElement("p")
        PrecoProduto.textContent =`Produto: ${nomeProduto} Valor: ${valorPreco}`
        // 6. Insira esse elemento dentro de resultado.
        resultado.append(PrecoProduto)
        // 7. Após cadastrar, limpe os dois campos utilizando value.
        produto9.value= ""
        preco9.value = ""
        erro.textContent =""
    }
})


//07 -> montar lista a partir de array, remover itens e contar
// Use este array para montar a lista na página:
const metasLista = [
  { titulo: "Reserva de emergência", concluida: false },
  { titulo: "Pagar cartão", concluida: true },
  { titulo: "Viagem", concluida: false },
  { titulo: "Curso de inglês", concluida: true }
];

// 1. Selecione o ul "listaMetas" e o parágrafo "mensagemVazia"
const ulMetas = document.querySelector("#listaMetas");
const avisoVazio = document.querySelector("#mensagemVazia");

// 2. Percorra o array metasLista com forEach e, para cada meta:
//    - crie um elemento li com createElement
//    - coloque o título da meta como texto do li
//    - se a meta estiver concluída, adicione a classe "feita" no li
//    - coloque o li dentro do ul com append
metasLista.forEach((metaItem) => {
  const itemMeta = document.createElement("li");
  itemMeta.textContent = metaItem.titulo;

  if (metaItem.concluida) {
    itemMeta.classList.add("feita");
  }

  ulMetas.append(itemMeta);
});

// 3. Depois de montar a lista, remova da página apenas os li
//    que tiverem a classe "feita"
//    Dica: use querySelectorAll e o método remove()
const itensConcluidos = ulMetas.querySelectorAll("li.feita");
itensConcluidos.forEach((itemConcluido) => {
  itemConcluido.remove();
});

// 4. Por fim, conte quantos li restaram na lista (consulte a página,
//    não o array) e escreva em "mensagemVazia":
//    - se restou pelo menos 1: "Metas pendentes: X"
//    - se não restou nenhum: "Nenhuma meta pendente"
const totalRestante = ulMetas.querySelectorAll("li").length;

if (totalRestante >= 1) {
  avisoVazio.textContent = `Metas pendentes: ${totalRestante}`;
} else {
  avisoVazio.textContent = "Nenhuma meta pendente";
}



//------------------------------------------------ 12. LISTA DE TAREFAS COMPLETA

//01 -> adicionar, editar, excluir e concluir tarefas
const tarefa9 = document.querySelector("#tarefa")
const botaoADD9 = document.querySelector("#adicionar")
const lista9 = document.querySelector("#lista")

const tarefa1 = document.querySelector("#tarefa")
const botaoADD2 = document.querySelector("#adicionar")
const lista3 = document.querySelector("#lista")

// Variável para guardar a referência do texto da tarefa que está sendo editada
let tarefaEmEdicao = null

botaoADD2.addEventListener("click", function() {
    const textoTarefa = tarefa1.value.trim()

    if (textoTarefa !== "") {
        // Se estamos editando uma tarefa existente
        if (tarefaEmEdicao !== null) {
            tarefaEmEdicao.textContent = textoTarefa // Atualiza o texto
            tarefaEmEdicao = null                   // Limpa o estado de edição
            tarefa1.value = ""                      // Limpa o input
            return                                  // Interrompe para não criar nova tarefa
        }

        // Criando nova tarefa
        const tarefaAdd2 = document.createElement("li")

        // Usamos um span para separar o texto dos botões
        const spanTexto = document.createElement("span")
        spanTexto.textContent = textoTarefa

        // btn editar
        const botaoEditar = document.createElement("button")
        botaoEditar.textContent = "Editar"
        botaoEditar.addEventListener("click", function(){
            tarefa1.value = spanTexto.textContent
            tarefaEmEdicao = spanTexto // Marca este span como o alvo da edição
            tarefa1.focus()            // Opcional: joga o cursor direto para o input
        })

        // btn remover
        const botaoRemover = document.createElement("button")
        botaoRemover.textContent = "Excluir"
        botaoRemover.addEventListener("click", function() {
            tarefaAdd2.remove()
            // Se a tarefa que estava sendo editada for excluída, cancela o modo de edição
            if (tarefaEmEdicao === spanTexto) {
                tarefaEmEdicao = null
                tarefa1.value = ""
            }
        })

        // btn concluido
        const botaoConcluido = document.createElement("button")
        botaoConcluido.textContent = "Concluido"
        botaoConcluido.addEventListener("click", function(){
            if(tarefaAdd2.style.textDecoration === "line-through"){
                tarefaAdd2.style.textDecoration = "none"
            } else {
                tarefaAdd2.style.textDecoration = "line-through"
            }
        })

        // juncao (incluindo o span e o botão de editar)
        tarefaAdd2.append(spanTexto, botaoEditar, botaoRemover, botaoConcluido)
        lista3.append(tarefaAdd2)

        tarefa1.value = ""
    } else {
        console.log("É preciso escrever uma tarefa")
    }
})



//------------------------------------------------ 13. VALIDAÇÃO DE FORMULÁRIOS

//01 -> checkValidity
const formulario3 = document.querySelector("#formulario")
const email2 = document.querySelector("#email")

formulario3.addEventListener("submit", function(event) {
    event.preventDefault()

    if (email2.checkValidity()) {
        console.log("Email válido")
    } else {
        console.log("Email inválido")
    }
})


//02 -> setCustomValidity
const formulario4 = document.querySelector("#formulario")
const email3 = document.querySelector("#email")

formulario4.addEventListener("submit", function(event) {
    event.preventDefault()

    email3.setCustomValidity("")

    if (!email3.value.trim()) {
        email3.setCustomValidity("O e-mail é obrigatório")
    } else if (!email3.checkValidity()) {
        email3.setCustomValidity("Digite um e-mail válido")
    } else {
        console.log("E-mail válido")
    }
})


//03 -> validação em tempo real (input) + submit com reportValidity
const formulario8 = document.querySelector("#formulario")
const email8 = document.querySelector("#email")
const mensagem = document.querySelector("#mensagem")

// Validação em tempo real
email8.addEventListener("input", function() {

    // Limpa erros personalizados anteriores
    email8.setCustomValidity("")

    if (email8.value.trim() === "") {
        mensagem.textContent = ""
    }
    else if (!email8.checkValidity()) {
        mensagem.textContent = "E-mail inválido"
    }
    else {
        mensagem.textContent = "Formato de e-mail válido!"
    }
})

// Envio do formulário
formulario8.addEventListener("submit", function(event) {
    event.preventDefault()

    email8.setCustomValidity("")

    if (!email8.checkValidity()) {
        email8.setCustomValidity("Digite um e-mail válido")
        email8.reportValidity()
    }
    else {
        mensagem.textContent = "Cadastro realizado com sucesso!"
    }
})


//04 -> cadastro com nome e senha (em andamento)
const formulario5 = document.querySelector("#formularioCadastro")
const nome9 = document.querySelector("#nome")
const senha5 = document.querySelector("#senha")
const mensagemSenha = document.querySelector("#mensagemSenha")
const resultado15 = document.querySelector("#resultado")


nome9.addEventListener("input", function(event){

    if (nome9.value.trim() === "") {
        resultado15.textContent ="Nome invalido"
    }
})



//------------------------------------------------ 14. EXERCÍCIOS INTEGRADOS

//01 -> Cadastro de despesa (dataset, checked, toFixed, disabled)
// 1. Selecionar os elementos
const formularioGasto = document.querySelector("#formDespesa");
const campoDescricao = document.querySelector("#descricaoDespesa");
const campoValor = document.querySelector("#valorDespesa");
const campoCategoria = document.querySelector("#categoriaDespesa");
const campoPaga = document.querySelector("#pagaDespesa");
const botaoSalvarGasto = document.querySelector("#botaoSalvar");
const listaGastosSalvos = document.querySelector("#listaDespesas");
const textoStatus = document.querySelector("#statusDespesa");

// 2. Ler os valores
const descricaoLida = campoDescricao.value;
const valorLido = Number(campoValor.value);
const categoriaLida = campoCategoria.value;
const pagaLida = campoPaga.checked;

// 3. Validar
if (descricaoLida === "" || valorLido <= 0) {
  botaoSalvarGasto.disabled = true;
  textoStatus.textContent = "Dados inválidos";
} else {
  // 4. Criar o li
  const itemDespesa = document.createElement("li");
  itemDespesa.textContent = `${descricaoLida} - R$ ${valorLido.toFixed(2)}`;

  // 5. Dataset e classe
  itemDespesa.dataset.categoria = categoriaLida;
  itemDespesa.dataset.id = 1;
  if (pagaLida) {
    itemDespesa.classList.add("paga");
  }

  // 6. Colocar na lista e avisar
  listaGastosSalvos.append(itemDespesa);
  textoStatus.textContent = "Despesa salva";

  // 7. Limpar os campos
  campoDescricao.value = "";
  campoValor.value = "";
  campoPaga.checked = false;

  // 8. Ler pelo dataset
  console.log(itemDespesa.dataset.categoria);
}


//02 -> Painel de assinaturas (filter, dataset, closest, total)
const assinaturasBase = [
  { id: 11, nome: "Streaming de vídeo", preco: 39.9, categoria: "streaming", ativa: true },
  { id: 12, nome: "Streaming de música", preco: 21.9, categoria: "streaming", ativa: false },
  { id: 13, nome: "Plataforma de cursos", preco: 49, categoria: "estudo", ativa: true },
  { id: 14, nome: "Aulas de idiomas", preco: 79.9, categoria: "estudo", ativa: true }
];

// 1. Selecionar os elementos
const seletorCategoria = document.querySelector("#categoria");
const campoSomenteAtivas = document.querySelector("#somenteAtivas");
const campoLimite = document.querySelector("#limiteMensal");
const listaAssinaturas = document.querySelector("#listaAssinaturas");
const textoResumo = document.querySelector("#resumoPainel");

// 2. Ler os valores dos elementos
const categoriaEscolhida = seletorCategoria.value;
const filtrarAtivas = campoSomenteAtivas.checked;
const limiteMensal = Number(campoLimite.value);

// 3. Filtrar as assinaturas
const assinaturasFiltradas = assinaturasBase.filter((assinatura) => {
  const categoriaValida =
    categoriaEscolhida === "todas" ||
    assinatura.categoria === categoriaEscolhida;

  const statusValido =
    !filtrarAtivas || assinatura.ativa;

  return categoriaValida && statusValido;
});

// 4. Criar os elementos da lista
assinaturasFiltradas.forEach((assinatura) => {
  const itemLista = document.createElement("li");
  const nomeAssinatura = document.createElement("span");

  nomeAssinatura.textContent = assinatura.nome;

  itemLista.dataset.id = assinatura.id;
  itemLista.dataset.categoria = assinatura.categoria;

  itemLista.setAttribute(
    "title",
    `Preço: R$ ${assinatura.preco.toFixed(2)}`
  );

  if (!assinatura.ativa) {
    itemLista.classList.add("inativa");
  }

  itemLista.appendChild(nomeAssinatura);
  listaAssinaturas.appendChild(itemLista);
});

// 5. Selecionar os spans e utilizar closest()
const nomesExibidos = listaAssinaturas.querySelectorAll("span");

nomesExibidos.forEach((span) => {
  const itemPai = span.closest("li");

  console.log(`${itemPai.dataset.id} - ${span.textContent}`);
});

// 6. Calcular o total das assinaturas
let totalAssinaturas = 0;

assinaturasFiltradas.forEach((assinatura) => {
  totalAssinaturas += assinatura.preco;
});

if (assinaturasFiltradas.length === 0) {
  textoResumo.textContent = "Nenhuma assinatura encontrada";
  campoLimite.disabled = true;
} else {
  textoResumo.textContent =
    `Total: R$ ${totalAssinaturas.toFixed(2)} (${assinaturasFiltradas.length} assinaturas)`;

  campoLimite.disabled = false;

  if (totalAssinaturas > limiteMensal) {
    textoResumo.classList.add("acima-limite");
  }
}




// 1. Selecione o h1 pelo id e troque o texto dele para "Painel de gastos"
const titulo = document.getElementById("titulo"); // Substitua "titulo" pelo id real do seu h1
titulo.textContent = "Painel de gastos";


// 2. Selecione TODOS os elementos com a classe "aviso"
//    e troque o texto de cada um para "Pronto!"
const avisos = document.querySelectorAll(".aviso");
avisos.forEach((aviso) => {
  aviso.textContent = "Pronto!";
});


// 3. Selecione o primeiro <li> da lista (use querySelector dentro de #lista)
//    e mostre o texto dele no console
const primeiroItem = document.querySelector("#lista li");
console.log(primeiroItem.textContent);


// 4. Descubra quantos <li> existem em #lista e mostre no console
//    (ex: "A lista tem X itens")
const todosOsItens = document.querySelectorAll("#lista li");
console.log(`A lista tem ${todosOsItens.length} itens`);



//===============REVISAO 



const titulo = document.getElementById("titulo");
titulo.textContent = "Minhas Tarefas";
titulo.style.color = "blue";



const entrada = document.getElementById("entrada");
const btnAdd = document.getElementById("btnAdd");
const lista = document.getElementById("lista");

btnAdd.addEventListener("click", () => {
  const texto = entrada.value.trim();
  if (texto === "") return;

  const li = document.createElement("li");
  li.textContent = texto;
  lista.appendChild(li);

  entrada.value = "";
  entrada.focus();
});




lista.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("concluida");
  }
});

lista.addEventListener("dblclick", (e) => {
  if (e.target.tagName === "LI") {
    e.target.remove();
  }
});





// 1. Selecione o h1 pelo id e troque o texto dele para "Painel de gastos"
const titulo = document.getElementById("titulo"); // Substitua "titulo" pelo id real do seu h1
titulo.textContent = "Painel de gastos";


// 2. Selecione TODOS os elementos com a classe "aviso"
//    e troque o texto de cada um para "Pronto!"
const avisos = document.querySelectorAll(".aviso");
avisos.forEach((aviso) => {
  aviso.textContent = "Pronto!";
});


// 3. Selecione o primeiro <li> da lista (use querySelector dentro de #lista)
//    e mostre o texto dele no console
const primeiroItem = document.querySelector("#lista li");
console.log(primeiroItem.textContent);


// 4. Descubra quantos <li> existem em #lista e mostre no console
//    (ex: "A lista tem X itens")
const todosOsItens = document.querySelectorAll("#lista li");
console.log(`A lista tem ${todosOsItens.length} itens`);