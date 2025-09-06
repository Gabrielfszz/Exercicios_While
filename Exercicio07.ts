// Declara e inicializa 'a' com 0, o primeiro termo da sequência de Fibonacci.
let a: number = 0;
// Declara e inicializa 'b' com 1, o segundo termo da sequência.
let b: number = 1;
// Define o número de termos da sequência que queremos gerar.
let termos: number = 10;
// Inicializa um contador para controlar o laço 'while'.
let contador: number = 1;

// Inicia um laço 'while' que será executado enquanto o 'contador' for menor ou igual ao número de 'termos' desejado.
while (contador <= termos) {
    // Imprime o termo atual da sequência (que está armazenado em 'a').
    console.log(a);
    // Calcula o próximo termo da sequência somando os dois termos anteriores ('a' e 'b').
    let proximo = a + b;
    // Atualiza o valor de 'a', fazendo-o receber o valor que 'b' tinha.
    a = b;
    // Atualiza o valor de 'b', fazendo-o receber o valor do 'proximo' termo calculado.
    b = proximo;
    // Incrementa o contador para controlar o número de iterações e evitar um loop infinito.
    contador++;
}