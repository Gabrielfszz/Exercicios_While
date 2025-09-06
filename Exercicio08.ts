// Declara e inicializa um array chamado 'valores' contendo números. A anotação 'number[]' define o tipo como um array de números.
let valores: number[] = [10, 20, 30, 40, 50];
// Declara uma variável 'idx' (índice) que será usada para percorrer as posições do array, começando em 0.
let idx: number = 0;
// Declara uma variável 'total' para acumular a soma dos valores do array, inicializada com 0.
let total: number = 0;

// Inicia um laço 'while' que continuará executando enquanto o índice 'idx' for menor que o comprimento total do array 'valores'.
// 'valores.length' retorna o número de elementos no array (neste caso, 5).
while (idx < valores.length) {
    // Adiciona o valor do elemento na posição 'idx' do array 'valores' à variável 'total'.
    // Ex: na primeira iteração, total = 0 + valores[0] (10).
    total += valores[idx];
    // Incrementa o índice 'idx' em 1 para acessar o próximo elemento na próxima iteração.
    idx++;
}

// Após o laço percorrer todos os elementos e somá-los, imprime o resultado final.
console.log(`Total: ${total}`);