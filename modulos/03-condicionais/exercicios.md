## <img src="assets/titulo-exercicios.svg" alt="Exercícios de condicionais">

Tente responder antes de abrir a pista ou a solução. Você pode escrever no papel ou testar no console do navegador.

## <img src="assets/titulo-facil.svg" alt="Fácil">

<img src="assets/exercicio-1.svg" alt="Exercício 1: Pode votar? Crie uma variável idade e mostre se a pessoa já pode votar (16 anos ou mais).">

<details>
<summary><picture><img src="assets/botao-pista.svg" alt="Ver pista" align="middle"></picture></summary>

Use `if` e `else`. Para "16 ou mais", o operador é `>=`.

</details>

<details>
<summary><picture><img src="assets/botao-solucao.svg" alt="Ver solução" align="middle"></picture></summary>

```javascript
const idade = 17;

if (idade >= 16) {
  console.log("Pode votar"); // é este que aparece
} else {
  console.log("Ainda não pode votar");
}
```

Teste também com 15 e com 16.

</details>

<br>

<img src="assets/exercicio-2.svg" alt="Exercício 2: Par ou ímpar: crie uma variável numero e mostre se ele é par ou ímpar.">

<details>
<summary><picture><img src="assets/botao-pista.svg" alt="Ver pista" align="middle"></picture></summary>

Um número é par quando o resto da divisão por 2 é zero.

</details>

<details>
<summary><picture><img src="assets/botao-solucao.svg" alt="Ver solução" align="middle"></picture></summary>

```javascript
const numero = 7;

if (numero % 2 === 0) {
  console.log("Par");
} else {
  console.log("Ímpar"); // é este que aparece
}
```

O `%` calcula o resto da divisão. Em 7 dividido por 2, sobra 1.

</details>

<br>

## <img src="assets/titulo-medio.svg" alt="Médio">

<img src="assets/exercicio-3.svg" alt="Exercício 3: Semáforo: crie uma variável cor e use switch para mostrar a ação de verde, amarelo e vermelho.">

<details>
<summary><picture><img src="assets/botao-pista.svg" alt="Ver pista" align="middle"></picture></summary>

Faça um `case` para cada cor, com `break`, e um `default` para cores que não existem.

</details>

<details>
<summary><picture><img src="assets/botao-solucao.svg" alt="Ver solução" align="middle"></picture></summary>

```javascript
const cor = "amarelo";

switch (cor) {
  case "verde":
    console.log("Siga");
    break;
  case "amarelo":
    console.log("Atenção"); // é este que aparece
    break;
  case "vermelho":
    console.log("Pare");
    break;
  default:
    console.log("Cor inválida");
}
```

Escreva a cor em letras minúsculas: para o JavaScript, "Verde" e "verde" são textos diferentes.

</details>

<br>

<img src="assets/exercicio-4.svg" alt="Exercício 4: Desconto na loja: compras a partir de 200 têm 20% de desconto e a partir de 100 têm 10%. Calcule o valor final.">

<details>
<summary><picture><img src="assets/botao-pista.svg" alt="Ver pista" align="middle"></picture></summary>

Teste primeiro o valor maior. Para tirar 10%, multiplique por `0.9`.

</details>

<details>
<summary><picture><img src="assets/botao-solucao.svg" alt="Ver solução" align="middle"></picture></summary>

```javascript
const total = 150;
let valorFinal = total;

if (total >= 200) {
  valorFinal = total * 0.8;
} else if (total >= 100) {
  valorFinal = total * 0.9;
}

console.log(valorFinal); // 135
```

Abaixo de 100, nenhuma condição é verdadeira e o valor continua o mesmo.

</details>

<br>

## <img src="assets/titulo-desafio.svg" alt="Desafio">

<img src="assets/exercicio-5.svg" alt="Exercício 5: Login: crie as variáveis usuario e senha. Libere o acesso só quando forem &quot;ana&quot; e &quot;1234&quot;.">

<details>
<summary><picture><img src="assets/botao-pista.svg" alt="Ver pista" align="middle"></picture></summary>

As duas condições precisam ser verdadeiras ao mesmo tempo.

</details>

<details>
<summary><picture><img src="assets/botao-solucao.svg" alt="Ver solução" align="middle"></picture></summary>

```javascript
const usuario = "ana";
const senha = "1234";

if (usuario === "ana" && senha === "1234") {
  console.log("Acesso liberado"); // é este que aparece
} else {
  console.log("Usuário ou senha incorretos");
}
```

Este exemplo é só para treinar. Em um sistema real, a senha nunca fica escrita no código.

</details>

<br>

<img src="assets/exercicio-6.svg" alt="Exercício 6: Cinema: estudantes ou pessoas com 60 anos ou mais pagam 15. As outras pagam 30. Use o operador ternário para mostrar o preço.">

<details>
<summary><picture><img src="assets/botao-pista.svg" alt="Ver pista" align="middle"></picture></summary>

Junte as duas situações com `||` e depois escolha o preço com `?` e `:`.

</details>

<details>
<summary><picture><img src="assets/botao-solucao.svg" alt="Ver solução" align="middle"></picture></summary>

```javascript
const idade = 25;
const ehEstudante = true;

const temMeiaEntrada = ehEstudante || idade >= 60;
const preco = temMeiaEntrada ? 15 : 30;

console.log(preco); // 15
```

Dar um nome à condição, como `temMeiaEntrada`, deixa o código mais fácil de ler.

</details>

<br>

<p align="center">
  <a href="README.md"><img src="assets/botao-voltar.svg" alt="Voltar para a explicação"></a>
</p>
