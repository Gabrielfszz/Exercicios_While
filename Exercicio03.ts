// Declara a variável 'N', o número máximo até o qual a soma será calculada, e a inicializa com 100.
let N: number = 100;
// Declara a variável 'soma' para acumular o resultado e a inicializa com 0.
let soma: number = 0;
// Declara a variável 'k' como um contador para o laço, começando em 1.
let k: number = 1;

// Inicia um laço 'while' que continuará executando enquanto o contador 'k' for menor ou igual a 'N'.
while (k <= N) {
    // Adiciona o valor atual do contador 'k' à variável 'soma'.
    soma += k;
    // Incrementa o contador 'k' em 1 para a próxima iteração e para garantir que o laço termine.
    k++;
}

// Após o término do laço, imprime o resultado final da soma no console.
console.log(`Soma de 1 até ${N} = ${soma}`);