// Declara uma variável 'n' do tipo 'number' e a inicializa com 10. Será o nosso contador regressivo.
let n: number = 10;

// Inicia um laço 'while' que continuará executando o bloco de código
// enquanto a condição (n >= 1) for verdadeira.
while (n >= 1) {
    // Imprime o valor atual de 'n' no console.
    console.log(n);
    // Decrementa o valor de 'n' em 1 a cada iteração, fazendo a contagem regressiva
    // e garantindo que o loop termine quando 'n' chegar a 0.
    n--;
}

// Esta linha é executada somente após o término do laço 'while'.
console.log("FIM!");