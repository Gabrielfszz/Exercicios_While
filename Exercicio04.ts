// Declara a variável 'base' que será usada para a tabuada, inicializando-a com o valor 7.
let base: number = 7;
// Declara a variável 'mult' que servirá como multiplicador e contador do laço, começando em 1.
let mult: number = 1;

// Inicia um laço 'while' que continuará a ser executado enquanto a variável 'mult' for menor ou igual a 10.
while (mult <=10) {
    // A cada iteração, imprime uma linha da tabuada, mostrando a base, o multiplicador atual e o resultado.
    console.log(`${base} x ${mult} = ${base * mult}`);
    // Incrementa o multiplicador em 1 para a próxima iteração e para garantir o término do laço.
    mult++;   
}