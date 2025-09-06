// Declara a variável 'texto' do tipo 'string' e a inicializa com o valor "Gabriel".
let texto: string = "Gabriel";
// Declara a variável 'invertido' como uma string vazia, que será usada para construir o texto invertido.
let invertido: string = "";
// Declara a variável 'p' (posição) como um contador.
// 'texto.length - 1' a inicializa com o índice do último caractere da string 'texto'.
let p: number = texto.length - 1;

// Inicia um laço 'while' que continuará executando enquanto o contador 'p' for maior ou igual a 0.
while (p >= 0) {
    // Concatena o caractere da string 'texto' na posição 'p' ao final da string 'invertido'.
    // A cada iteração, um caractere é adicionado do fim para o começo.
    invertido += texto[p];
    // Decrementa o contador 'p' em 1 para mover para o caractere anterior na próxima iteração.
    p--;
}

// Imprime o texto original no console.
console.log(`Original: ${texto}`);
// Imprime a string invertida resultante no console.
console.log(`Invertido: ${invertido}`);