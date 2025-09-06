// Declara uma variável 'i' do tipo 'number' e a inicializa com o valor 1. Esta será nossa variável de controle.
let i: number = 1;

// Inicia um laço de repetição 'while'. O código dentro do bloco {} será executado repetidamente
// enquanto a condição (i <= 10) for verdadeira.
while (i<= 10) {
    // Imprime o valor atual da variável 'i' no console.
    console.log(i);
    // Incrementa o valor de 'i' em 1. Esta linha é fundamental para que, em algum momento,
    // a condição do 'while' se torne falsa, evitando um loop infinito.
    i++;
}