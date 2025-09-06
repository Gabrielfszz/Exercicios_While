// Declara a variável 'palavra' do tipo 'string' a ser verificada.
let palavra: string = "radar";
// Declara a variável 'esq' (esquerda) como um ponteiro para o início da string.
let esq: number = 0;
// Declara a variável 'dir' (direita) como um ponteiro para o fim da string.
let dir: number = palavra.length - 1;
// Declara uma variável booleana 'ehPalindromo' como um sinalizador, assumindo inicialmente que a palavra é um palíndromo.
let ehPalindromo: boolean = true;

// Inicia um laço 'while' que continuará enquanto o ponteiro da esquerda for menor que o da direita.
while (esq < dir) {
    // Compara o caractere na posição da esquerda com o caractere na posição da direita.
    if (palavra[esq] !== palavra[dir]) {
        // Se os caracteres forem diferentes, a palavra não é um palíndromo.
        // Muda o sinalizador para falso.
        ehPalindromo = false;
        // Interrompe o laço imediatamente, pois não é mais necessário verificar.
        break
    }
    // Move o ponteiro da esquerda uma posição para a direita.
    esq++;
    // Move o ponteiro da direita uma posição para a esquerda, aproximando os ponteiros.
    dir--;
}

// Usa um operador ternário para imprimir o resultado final com base no valor do sinalizador 'ehPalindromo'.
console.log(ehPalindromo ? "É palíndromo" : "Não é palíndromo");