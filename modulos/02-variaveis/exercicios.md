## <img src="assets/titulo-exercicios.svg" alt="Exercícios de variáveis">

Tente responder antes de abrir a pista ou a solução. Você pode escrever no papel ou testar no console do navegador.

## <img src="assets/titulo-facil.svg" alt="Fácil">

<img src="assets/exercicio-1.svg" alt="Exercício 1: Crie variáveis com um nome e uma idade e mostre as duas no console." width="100%">

<details>
<summary><picture><img src="assets/botao-pista.svg" alt="Ver pista" align="middle"></picture></summary>

Escolha `const` ou `let` e lembre das aspas no texto.

</details>

<details>
<summary><picture><img src="assets/botao-solucao.svg" alt="Ver solução" align="middle"></picture></summary>

```javascript
const nome = "Ana";
const idade = 20;

console.log(nome, idade); // Ana 20
```

Use o seu nome e a sua idade, se quiser.

</details>

<br>

<img src="assets/exercicio-2.svg" alt="Exercício 2: Qual é o tipo de cada valor: &quot;10&quot;, 10 e false?" width="100%">

<details>
<summary><picture><img src="assets/botao-pista.svg" alt="Ver pista" align="middle"></picture></summary>

Repare nas aspas.

</details>

<details>
<summary><picture><img src="assets/botao-solucao.svg" alt="Ver solução" align="middle"></picture></summary>

- `"10"` é um texto (`string`).
- `10` é um número (`number`).
- `false` é um booleano (`boolean`).

</details>

<br>

## <img src="assets/titulo-medio.svg" alt="Médio">

<img src="assets/exercicio-3.svg" alt="Exercício 3: Um caderno custa 12.5 e você vai comprar 3. Calcule o total e mostre no console." width="100%">

<details>
<summary><picture><img src="assets/botao-pista.svg" alt="Ver pista" align="middle"></picture></summary>

Guarde o preço e a quantidade em variáveis. Depois multiplique.

</details>

<details>
<summary><picture><img src="assets/botao-solucao.svg" alt="Ver solução" align="middle"></picture></summary>

```javascript
const preco = 12.5;
const quantidade = 3;
const total = preco * quantidade;

console.log(total); // 37.5
```

</details>

<br>

<img src="assets/exercicio-4.svg" alt="Exercício 4: Encontre o erro neste código: const saldo = 50; saldo = saldo + 20; console.log(saldo);" width="100%">

<details>
<summary><picture><img src="assets/botao-pista.svg" alt="Ver pista" align="middle"></picture></summary>

Qual palavra não deixa o valor mudar?

</details>

<details>
<summary><picture><img src="assets/botao-solucao.svg" alt="Ver solução" align="middle"></picture></summary>

O `saldo` foi criado com `const`, por isso não pode receber outro valor. Troque por `let`:

```javascript
let saldo = 50;
saldo = saldo + 20;
console.log(saldo); // 70
```

</details>

<br>

## <img src="assets/titulo-desafio.svg" alt="Desafio">

<img src="assets/exercicio-5.svg" alt="Exercício 5: Faça o teste de mesa. O que aparece no console? let a = 8; let b = 3; a = a - b; b = a * 2; console.log(a, b);" width="100%">

<details>
<summary><picture><img src="assets/botao-pista.svg" alt="Ver pista" align="middle"></picture></summary>

Anote o valor de `a` e de `b` depois de cada linha.

</details>

<details>
<summary><picture><img src="assets/botao-solucao.svg" alt="Ver solução" align="middle"></picture></summary>

| Linha | `a` | `b` | Aparece no console |
|---|---|---|---|
| 1 | 8 | | |
| 2 | 8 | 3 | |
| 3 | 5 | 3 | |
| 4 | 5 | 10 | |
| 5 | 5 | 10 | 5 10 |

</details>

<br>

<img src="assets/exercicio-6.svg" alt="Exercício 6: Troque os valores: no final, a deve valer 2 e b deve valer 1. let a = 1; let b = 2;" width="100%">

<details>
<summary><picture><img src="assets/botao-pista.svg" alt="Ver pista" align="middle"></picture></summary>

Se você copiar `b` direto para `a`, o valor antigo de `a` se perde. Onde guardá-lo antes?

</details>

<details>
<summary><picture><img src="assets/botao-solucao.svg" alt="Ver solução" align="middle"></picture></summary>

Use uma terceira variável para guardar um dos valores:

```javascript
let a = 1;
let b = 2;

const guardado = a;
a = b;
b = guardado;

console.log(a, b); // 2 1
```

</details>

<br>

<p align="center">
  <a href="README.md"><img src="assets/botao-voltar.svg" alt="Voltar para a explicação"></a>
</p>
