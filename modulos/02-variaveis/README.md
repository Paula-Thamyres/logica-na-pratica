<img src="assets/banner.svg" alt="Módulo 02: Variáveis, tipos, operadores e teste de mesa" width="100%">

## <img src="assets/titulo-variaveis.svg" alt="Variáveis">

Uma variável é um nome que guarda um valor para o programa usar depois. Pense em uma caixa com etiqueta: a etiqueta é o nome e o que está dentro é o valor.

Em JavaScript, criamos variáveis com `const` ou `let`:

```javascript
const nome = "Ana";
let idade = 20;

idade = 21;

console.log(nome, idade); // Ana 21
```

| Palavra | Quando usar |
|---|---|
| `const` | O nome vai continuar apontando para o mesmo valor. |
| `let` | O valor vai mudar durante o programa. |

Uma boa prática é começar com `const` e trocar para `let` só quando precisar mudar o valor.

Escolha nomes que expliquem o que está guardado. `precoTotal` diz muito mais do que `x`. O nome não pode ter espaço nem começar com número.

## <img src="assets/titulo-tipos.svg" alt="Tipos de dados">

Todo valor tem um tipo. Estes três são os primeiros que você vai usar:

<p align="center">
  <img src="assets/tipos.svg" alt="Texto, como Ana. Número, como 21 ou 7.5. Booleano, true ou false">
</p>

Texto fica entre aspas. Número com casas decimais usa ponto, e não vírgula. Booleano responde sim (`true`) ou não (`false`).

O `typeof` mostra o tipo de um valor:

```javascript
console.log(typeof "25"); // string
console.log(typeof 25); // number
console.log(typeof true); // boolean
```

`"25"` está entre aspas, então é um texto, mesmo parecendo um número.

## <img src="assets/titulo-operadores.svg" alt="Operadores">

Operadores são os símbolos que fazem contas, comparam valores e juntam condições.

<p align="center">
  <img src="assets/operadores.svg" alt="Operadores de contas, de comparação e lógicos">
</p>

| Operador | O que faz | Exemplo | Resultado |
|---|---|---|---|
| `+` | soma | `7 + 2` | `9` |
| `-` | subtrai | `7 - 2` | `5` |
| `*` | multiplica | `7 * 2` | `14` |
| `/` | divide | `7 / 2` | `3.5` |
| `%` | resto da divisão | `7 % 2` | `1` |
| `===` | é igual? | `7 === 2` | `false` |
| `!==` | é diferente? | `7 !== 2` | `true` |
| `>` | é maior? | `7 > 2` | `true` |
| `<` | é menor? | `7 < 2` | `false` |
| `>=` | é maior ou igual? | `7 >= 7` | `true` |
| `<=` | é menor ou igual? | `7 <= 2` | `false` |
| `&&` | as duas são verdadeiras? | `true && false` | `false` |
| `\|\|` | pelo menos uma é verdadeira? | `true \|\| false` | `true` |
| `!` | inverte o valor | `!true` | `false` |

O sinal `+` também junta textos:

```javascript
console.log("Olá, " + "Ana"); // Olá, Ana
console.log("2" + 3); // 23
console.log(Number("2") + 3); // 5
```

Quando um dos lados é texto, o `+` junta em vez de somar. O `Number` transforma o texto em número antes da conta.

## <img src="assets/titulo-teste-de-mesa.svg" alt="Teste de mesa">

Teste de mesa é acompanhar o programa linha por linha, anotando quanto vale cada variável. Ele ajuda a entender o código e a descobrir onde está o erro.

```javascript
let pontos = 10;
pontos = pontos + 5;
pontos = pontos * 2;
console.log(pontos);
```

| Linha | O que acontece | `pontos` | Aparece no console |
|---|---|---|---|
| 1 | cria a variável | 10 | |
| 2 | soma 5 | 15 | |
| 3 | dobra o valor | 30 | |
| 4 | mostra o valor | 30 | 30 |

Em `pontos = pontos + 5`, o sinal `=` não quer dizer "é igual". Primeiro o programa calcula o lado direito, depois guarda o resultado na variável.

**Sua vez:** mude o valor inicial para 20, faça o teste de mesa no papel e só depois rode o código para conferir.

## <img src="assets/titulo-erros.svg" alt="Erros comuns">

- **Mudar uma `const`:** o programa para e mostra um erro.
- **Somar texto com número:** `"10" + 5` vira `"105"`.
- **Confundir `=` com `===`:** o primeiro guarda um valor, o segundo compara.
- **Usar vírgula no número:** escreva `7.5`, e não `7,5`.
- **Esquecer as aspas:** sem elas, o JavaScript entende o texto como nome de variável.

<br>

<p align="center">
  <a href="exercicios.md"><img src="assets/botao-exercicios.svg" alt="Ir para os exercícios"></a>
  <a href="https://paula-thamyres.github.io/logica-na-pratica/modulos/02-variaveis/jogo/"><img src="assets/botao-jogar.svg" alt="Jogar agora"></a>
</p>
