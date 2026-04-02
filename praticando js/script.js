/*
COMENTARIO EM BLOCOS
*/

//COMENTARIO EM LINHA

//VARIAVEIS- O que são?

//Palavras vhave para criar variaves:
/*
const
let
var
*/
 
// CONST -> Quando um valor pode mudar (+ seguro)
const idade = 17; // caixinha idade recebe o valor 30 

// LET -> Quando o valor pode mudar (+ utilizado)
let nome= "julia";

// VAR -> Forma antiga de declarar variaveis (evitar usar)
var cidade = "são caetano do sul"

// Imprimindo os valores 
/*console.log(idade); // imprimir o valor 30
console.log(nome); // imprimir o valor julia
console.log(cidade); // imprimir o valor são caetano do sul

// ALTERANDO VALORES 
console.log(nome); // Antes de alterar o nome 
nome="Adriely";
console.log(nome); // Depois de alterar o nome

console.log(idade); // Antes de alterar a idade
idade = 17;
console.log(idade); // Depois de alterar a idade 


let tamanho; // permite criar variavel 
const cor; // não permite criar variavel vazia 
 */

// INTERPOLAÇÃO
console.log(`meu nome é ${nome}, tenho ${idade} anos de idade.`)
console.log('juntando nome' + nome + "com idade" + idade )

// TIPOS PRIMITIVOS

// 1. String (textos em geral)
let mensagem = "olá mundo! ";
console.log(mensagem);

// 2.Number(numero -> aramazena numeros inteiros ou decimais)
let quantidade = 5; // numero inteiro
let temperatura = 36.5; // numero decimal (casas depois da virgula)

// 3. Boolean -> true/false (verdadeiro ou falso)
let estaChovendo = true;
let temSol = false;
console.log(typeof temSol);

// 4. Undefined -> variavel ainda não recebeu o valor
let pedido;
console.log(typeof pedido);

// 5. Null -> usado para representar ausencia intencional de valor 
let endereço = null
console.log(typeof endereço);

// CONVERSÃO DE TIPOS 

//Conversão Implicita (automatica)
console.log("5" + 3 );// concatenação -> 53 (tipo de string)
console.log("5" - 3); // tipo (tipo number)

//Conversão explicita (manual)
// acontece usando funções

// converter para numero:
let numero = "42" // strin(texto)
console.log(typeof numero);

let numeroConvertido = Number(numero); // converteu para number 
console.log(typeof numeroConvertido);

// converter para string:
let num = 100;
console.log(typeof num);

let texto = String(num); // convertendo o numero para texto 
console.log(typeof texto);

// converter booleano para numero
let trueConvertido = Number (true);
console.log(trueConvertido);

let falseConvertido = Number(false); //0
console.log(falseConvertido);

// OPERADORES RELACIONAIS
// servem para comparar valores

/*
    >    maior que
    <    menor que 
    >=   maior ou igual
    <=   menor ou igual
    ==   igualdade (ignora o tipo)
    ===  igualdade (verifica o tipo)
    !=   diferente(ignora o tipo)
    !==  diferente (verifica o tipo)
*/

// exemplos:
console.log(10 > 5); // true (verdadeiro)
console.log(10 < 5); //false  (falso)


//Diferença entre == e ===
console.log(5 == "5"); // ignora o tipo (true)
console.log(5 === "5"); //verifica o tipo (false)

//OPERADORES MATEMATICOS
//são usados para fazr calculos - como soma, multiplicação, etc

/*
    +   soma 
    -   subtração
    *   multiplicação
    /   divisão 
    %   resto da divisão
    **  potência
*/

// exemplos:
let a = 10;
let b = 5;

console.log(a+b); // soma   -> 15
console.log(a - b); // subtração  -> 5
console.log(a * b); // multiplicação -> 50
console.log(a / b) // divisão -> 2


//exemplo
// OPERADOR DE RESTO
console.log(10 % 3 ); // retornar o resto ->1
 
// OPERADOR DE POTENCIA
console.log(2 ** 3) // 2 elevado a 3 -> 2 * 2 * 2



