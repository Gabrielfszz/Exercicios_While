// Declara a variável 'acumulador' para somar os números sorteados, inicializando-a com 0.
let acumulador: number = 0;
// Declara a variável 'sorteado', que armazenará o número aleatório a cada iteração.
let sorteado: number;

// Inicia um laço 'do...while'. O bloco de código dentro do 'do' é executado pelo menos uma vez
// antes que a condição no 'while' seja verificada.
do {
    // Gera um número inteiro aleatório entre 1 e 10.
    // Math.random() -> número entre 0 (inclusivo) e 1 (exclusivo).
    // * 10 -> número entre 0 e 9.99...
    // Math.floor() -> arredonda para baixo (inteiro de 0 a 9).
    // + 1 -> desloca o intervalo para 1 a 10.
    sorteado = Math.floor(Math.random() * 10) + 1;
    // Adiciona o número sorteado ao acumulador.
    acumulador += sorteado;
    // Imprime o número que foi sorteado e o valor atual do acumulador.
    console.log(`Sorteado: ${sorteado} | Acumulado: ${acumulador}`);
// A condição do laço: o bloco continuará a ser executado enquanto o 'acumulador' for menor ou igual a 50.
} while (acumulador <= 50);

// Esta linha é executada somente após o laço terminar (quando o acumulador ultrapassar 50).
console.log("Limite atingido!");