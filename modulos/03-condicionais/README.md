<img src="assets/banner.svg" alt="Módulo 03: Estruturas condicionais" width="100%">

## <img src="assets/titulo-condicao.svg" alt="O que é uma condição">

Uma condição é uma pergunta que só pode ter duas respostas: verdadeiro (`true`) ou falso (`false`). Com ela, o programa escolhe qual caminho seguir.

<p align="center">
  <img src="assets/decisao.svg" alt="Fluxograma: está chovendo? Se sim, leve o guarda-chuva. Se não, saia sem ele">
</p>

Para fazer essas perguntas em JavaScript, usamos os operadores de comparação. Você os conheceu no módulo 02, e vale relembrar:

| Operador | Pergunta | Exemplo | Resultado |
|---|---|---|---|
| `===` | é igual? | `7 === 2` | `false` |
| `!==` | é diferente? | `7 !== 2` | `true` |
| `>` | é maior? | `7 > 2` | `true` |
| `<` | é menor? | `7 < 2` | `false` |
| `>=` | é maior ou igual? | `7 >= 7` | `true` |
| `<=` | é menor ou igual? | `7 <= 2` | `false` |

Cada comparação responde `true` ou `false`:

```javascript
const idade = 20;

console.log(idade >= 18); // true
console.log(idade === 15); // false
```

**Outro exemplo: bateria do celular**

```javascript
const bateria = 15;

console.log(bateria < 20); // true
```

Condições assim aparecem em avisos, filtros de busca e liberação de acesso.

## <img src="assets/titulo-if-else.svg" alt="if e else">

O `if` executa um bloco de código quando a condição é verdadeira. O `else` cuida do caso contrário.

```javascript
const estaChovendo = true;

if (estaChovendo) {
  console.log("Leve o guarda-chuva");
} else {
  console.log("Saia sem ele");
}
```

| Parte | Para que serve |
|---|---|
| `if` | começa a pergunta |
| `( )` | guardam a condição |
| `{ }` | guardam o que será executado |
| `else` | o que fazer quando a condição é falsa |

O `else` é opcional. Use quando houver algo a fazer no caso contrário.

**Outro exemplo: compra com saldo**

```javascript
const saldo = 50;
const preco = 80;

if (saldo >= preco) {
  console.log("Compra aprovada");
} else {
  console.log("Saldo insuficiente"); // é este que aparece
}
```

O `if` com `else` também serve para conferir uma senha ou avisar que um produto acabou.

## <img src="assets/titulo-else-if.svg" alt="else if">

Quando há mais de dois caminhos, o `else if` acrescenta novas perguntas:

```javascript
const nota = 6;

if (nota >= 7) {
  console.log("Aprovado");
} else if (nota >= 5) {
  console.log("Recuperação"); // é este que aparece
} else {
  console.log("Reprovado");
}
```

O programa testa de cima para baixo e para na primeira condição verdadeira. Por isso a ordem importa: se `nota >= 5` viesse primeiro, uma nota 9 cairia em recuperação.

**Outro exemplo: previsão do tempo**

```javascript
const temperatura = 24;

if (temperatura >= 30) {
  console.log("Calor");
} else if (temperatura >= 18) {
  console.log("Agradável"); // é este que aparece
} else {
  console.log("Frio");
}
```

Use o mesmo formato para faixas de desconto, níveis de um jogo ou valor do frete.

## <img src="assets/titulo-combinadas.svg" alt="Condições combinadas">

Às vezes uma pergunta só não basta.

| Operador | Quando o resultado é verdadeiro | Exemplo |
|---|---|---|
| `&&` | quando as duas condições são verdadeiras | `sol && folga` |
| `\|\|` | quando pelo menos uma é verdadeira | `pix \|\| cartao` |
| `!` | quando a condição é falsa | `!chovendo` |

```javascript
const idade = 20;
const temIngresso = true;

if (idade >= 18 && temIngresso) {
  console.log("Pode entrar");
} else {
  console.log("Não pode entrar");
}
```

**Outro exemplo: frete grátis**

```javascript
const totalDaCompra = 60;
const ehAssinante = true;

if (totalDaCompra >= 100 || ehAssinante) {
  console.log("Frete grátis"); // é este que aparece
} else {
  console.log("Frete cobrado");
}
```

Condições combinadas aparecem em login, cupons de desconto e formulários.

## <img src="assets/titulo-switch.svg" alt="switch">

O `switch` compara um mesmo valor com várias opções. Ele deixa o código mais organizado do que uma sequência longa de `else if`.

```javascript
const dia = "sábado";

switch (dia) {
  case "sábado":
  case "domingo":
    console.log("Fim de semana");
    break;
  case "sexta":
    console.log("Quase lá");
    break;
  default:
    console.log("Dia de semana");
}
```

| Parte | Para que serve |
|---|---|
| `case` | uma opção que será comparada com o valor |
| `break` | encerra o `switch` |
| `default` | o que fazer quando nenhuma opção combina |

Dois `case` seguidos, como sábado e domingo, levam ao mesmo resultado.

**Outro exemplo: cardápio**

```javascript
const opcao = 2;

switch (opcao) {
  case 1:
    console.log("Pizza");
    break;
  case 2:
    console.log("Hambúrguer"); // é este que aparece
    break;
  case 3:
    console.log("Salada");
    break;
  default:
    console.log("Opção inválida");
}
```

O `switch` combina com menus, escolha de idioma e formas de pagamento.

## <img src="assets/titulo-ternario.svg" alt="Operador ternário">

O operador ternário é um `if` curto, bom para escolher entre dois valores:

```javascript
const idade = 20;
const mensagem = idade >= 18 ? "Maior de idade" : "Menor de idade";

console.log(mensagem); // Maior de idade
```

Leia assim: a condição vem antes do `?`. Depois dele vem o valor para verdadeiro e, depois do `:`, o valor para falso.

Se a escolha ficar difícil de ler, prefira `if` e `else`.

**Outro exemplo: botão de curtir**

```javascript
const curtiu = true;
const textoDoBotao = curtiu ? "Descurtir" : "Curtir";

console.log(textoDoBotao); // Descurtir
```

O ternário é muito usado para trocar textos na tela, como "Ligado" e "Desligado".

**Sua vez:** crie uma variável `hora` e mostre "Bom dia" antes das 12, "Boa tarde" antes das 18 e "Boa noite" nos outros horários.

## <img src="assets/titulo-erros.svg" alt="Erros comuns">

- **Usar `=` na condição:** `=` guarda um valor. Para comparar, use `===`.
- **Colocar `;` depois da condição:** `if (idade >= 18);` encerra o `if` ali mesmo.
- **Errar a ordem no `else if`:** comece pela condição mais específica.
- **Esquecer o `break`:** o `switch` continua e executa o caso de baixo.
- **Repetir a variável pela metade:** escreva `nota >= 5 && nota < 7`, e não `nota >= 5 && < 7`.

<br>

<p align="center"><a href="exercicios.md"><img src="assets/botao-exercicios.svg" alt="Ir para os exercícios"></a></p>
