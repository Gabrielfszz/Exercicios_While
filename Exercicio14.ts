// Declara e inicializa uma variável 'm' do tipo 'number' que servirá como contador.
let m: number = 1;

// Inicia um laço 'while' que será executado enquanto 'm' for menor ou igual a 20.
while (m <= 20) {
    // Verifica se o número atual 'm' é um múltiplo de 3 (o resto da divisão por 3 é 0).
    if (m % 3 === 0) {
        // Se for um múltiplo de 3, incrementa 'm' para passar para o próximo número.
        m++;
        // A palavra-chave 'continue' interrompe a iteração atual do laço
        // e pula diretamente para a próxima verificação da condição do 'while'.
        // Isso faz com que a linha 'console.log(m)' seja ignorada para os múltiplos de 3.
        continue;
    }
    // Se o número não for um múltiplo de 3, esta linha é executada, imprimindo o valor de 'm'.
    console.log(m);
    // Incrementa 'm' para a próxima iteração.
    m++;
}