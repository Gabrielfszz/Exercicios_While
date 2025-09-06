// Declara uma variável 'x' do tipo 'number' para servir como contador, inicializando-a com 1.
let x: number = 1;

// Inicia um laço 'while' que será executado enquanto o valor de 'x' for menor ou igual a 50.
while (x <= 50) {
    // Dentro do laço, inicia uma condição 'if' para verificar se o número atual é par.
    // 'x % 2 === 0' checa se o resto da divisão de 'x' por 2 é igual a 0.
    if (x % 2 === 0) {
        // Se a condição for verdadeira (o número é par), imprime o valor de 'x' no console.
        console.log(x);
    }
    // Incrementa 'x' em 1 ao final de cada iteração, independentemente de ser par ou ímpar.
    // Isso garante que o laço percorra todos os números de 1 a 50 e eventualmente termine.
    x++;
}