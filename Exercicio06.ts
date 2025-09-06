// Declara a variável 'num', o número do qual queremos calcular o fatorial, inicializando com 5.
let num: number = 5;
// Declara a variável 'fat' para armazenar o resultado do fatorial, começando em 1.
let fat: number = 1;
// Declara a variável 'c' como um contador, que começa com o mesmo valor de 'num'.
let c: number = num;

// Inicia um laço 'while' que executa enquanto o contador 'c' for maior que 1.
while (c > 1) {
    // Multiplica o valor atual de 'fat' pelo valor atual do contador 'c'.
    fat *= c;
    // Decrementa o contador 'c' em 1 para a próxima iteração.
    c--;
}

// Após o laço terminar, imprime o resultado final do fatorial no console.
console.log(`${num}! = ${fat}`);