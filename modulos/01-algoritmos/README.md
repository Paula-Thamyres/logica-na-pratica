<img src="assets/banner.svg" alt="Módulo 01: Algoritmos" width="100%">

## <img src="assets/titulo-o-que-e.svg" alt="O que é um algoritmo">

É uma sequência de passos para resolver um problema. Fazer um café é um bom exemplo: existe uma ordem a seguir até a bebida ficar pronta.

## <img src="assets/titulo-bom-algoritmo.svg" alt="Como é um bom algoritmo">

<p align="center">
  <img src="assets/caracteristicas.svg" alt="Um bom algoritmo tem passos claros, ordem certa, começo e fim">
</p>

## <img src="assets/titulo-entrada-saida.svg" alt="Entrada, processamento e saída">

O algoritmo recebe uma entrada, faz algo com ela e entrega uma saída.

<p align="center">
  <img src="assets/entrada-saida.svg" alt="Entrada: água e pó. Processamento: ferver e coar. Saída: café pronto">
</p>

## <img src="assets/titulo-representar.svg" alt="Formas de representar">

**Texto:** ferva a água, coloque o filtro e o pó, despeje a água e sirva.

**Pseudocódigo:**

```text
início
  ferver a água
  colocar o filtro e o pó
  despejar a água
  servir o café
fim
```

**Fluxograma:**

<p align="center">
  <img src="assets/fluxograma-cafe.svg" alt="Fluxograma com os passos para fazer café, do início ao fim">
</p>

## <img src="assets/titulo-computador.svg" alt="Do papel para o computador">

Até aqui você viu o mesmo café escrito de três formas: texto, pseudocódigo e fluxograma. Elas ajudam a organizar o pensamento e são feitas para pessoas lerem.

O computador não executa nenhuma delas desse jeito. Para ele seguir os passos, escrevemos em uma **linguagem de programação**, que tem regras próprias. Uma letra ou um sinal fora do lugar pode fazer o programa não funcionar.

Neste projeto usamos JavaScript, uma linguagem muito usada em sites. Para começar, basta o navegador, sem instalar nada.

## <img src="assets/titulo-javascript.svg" alt="Primeiro contato com JavaScript">

O primeiro comando é o `console.log`. Ele mostra uma mensagem no console, uma área do navegador usada para testar código.

```js
console.log("Ferver a água");
```

| Parte | Para que serve |
|---|---|
| `console` | a área onde a mensagem aparece |
| `log` | a ação de mostrar a mensagem |
| `( )` | guardam o que será mostrado |
| `" "` | avisam que aquilo é um texto |
| `;` | marca o fim da instrução |

Agora o algoritmo inteiro, com uma linha para cada passo:

```js
console.log("Ferver a água");
console.log("Colocar o filtro e o pó");
console.log("Despejar a água");
console.log("Servir o café");
```

O computador não faz o café. Ele mostra as mensagens de cima para baixo, na ordem em que foram escritas:

```text
Ferver a água
Colocar o filtro e o pó
Despejar a água
Servir o café
```

Para testar, aperte F12 no navegador, abra a aba Console, cole o código e aperte Enter. Se o navegador pedir uma confirmação antes de colar, digite o código você mesmo.

**Sua vez:** troque a ordem de duas linhas e veja o que muda.

## <img src="assets/titulo-erros.svg" alt="Erros comuns">

- **Pular um passo:** despejar a água sem ter colocado o pó.
- **Trocar a ordem:** servir antes de coar.
- **Dar uma instrução vaga:** "prepare o café" não diz o que fazer.
- **Não prever o fim:** repetir um passo sem dizer quando parar.

<br>

<p align="center">
  <a href="exercicios.md"><img src="assets/botao-exercicios.svg" alt="Ir para os exercícios"></a>
  <a href="https://paula-thamyres.github.io/logica-na-pratica/modulos/01-algoritmos/jogo/"><img src="assets/botao-jogar.svg" alt="Jogar agora"></a>
</p>
