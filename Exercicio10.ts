// Declara um array de strings chamado 'lista'.
let lista: string[] = ["sq1", "ts", "js", "python", "go"];
// Declara uma variável 'alvo' com a string que queremos encontrar no array.
let alvo: string = "python";
// Declara 'pos' (posição) como um índice para percorrer o array, começando em 0.
let pos: number = 0;
// Declara uma variável booleana 'encontrado' como um "sinalizador" (flag), inicializada como falsa.
let encontrado: boolean = false;

// Inicia um laço 'while' para percorrer o array.
// ATENÇÃO: A condição 'pos <= lista.length' pode causar um erro, pois na última iteração,
// 'pos' será igual a 'lista.length', e 'lista[lista.length]' é uma posição que não existe (undefined).
// A condição correta seria 'pos < lista.length'.
while (pos < lista.length) {
    // Verifica se o elemento na posição atual 'pos' do array é igual ao 'alvo'.
    if (lista[pos] === alvo) {
        // Se encontrar, muda o sinalizador 'encontrado' para verdadeiro.
        encontrado = true;
        // O comando 'break' interrompe o laço 'while' imediatamente, pois o item já foi achado.
        break;
    }
    // Se não encontrou na posição atual, incrementa 'pos' para verificar a próxima posição.
    pos++;
}

// Usa um operador ternário para imprimir o resultado final.
// Se 'encontrado' for verdadeiro, imprime a mensagem de sucesso com a posição onde foi encontrado.
// Se for falso, imprime a mensagem de que não foi encontrado.
console.log(encontrado ? `Encontrado em lista[${pos}]` : "Não encontrado");