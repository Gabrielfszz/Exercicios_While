// Declara um array de números chamado 'nums' e o inicializa com um conjunto de valores.
let nums: number[] = [5, 12, 3, 27, 9, 27, 1];
// Declara uma variável 'iMax' que servirá como índice para percorrer o array, começando na posição 0.
let iMax: number = 0;
// Declara a variável 'maior' e a inicializa com o primeiro elemento do array (nums[0], que é 5).
// Esta é uma estratégia comum: assumir que o primeiro valor é o maior e depois comparar com os restantes.
let maior: number = nums[0];

// Inicia um laço 'while' que continuará enquanto o índice 'iMax' for menor que o número total de elementos no array 'nums'.
while (iMax < nums.length) {
    // A cada iteração, verifica se o elemento atual do array (nums[iMax]) é maior que o valor armazenado em 'maior'.
    if (nums[iMax] > maior) {
        // Se a condição for verdadeira, atualiza a variável 'maior' com este novo valor maior encontrado.
        maior = nums[iMax];
    }
    // Incrementa o índice 'iMax' para avançar para o próximo elemento na próxima iteração.
    iMax++;
}

// Após o laço ter percorrido todos os elementos, imprime o valor final da variável 'maior'.
console.log(`Maior valor: ${maior}`);