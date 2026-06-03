const vetor1 = [1, 2, 3, 4, 5];
const vetor2 = [3, 4, 5, 6, 7];
const intersecao = [];
let indiceIntersecao = 0;

for (let i = 0; i < vetor1.length; i++) {
    let elementoAtual = vetor1[i];
    
    // Verifica se o elemento está no vetor2
    let existeNoVetor2 = false;
    for (let j = 0; j < vetor2.length; j++) {
        if (elementoAtual === vetor2[j]) {
            existeNoVetor2 = true;
            break;
        }
    }
    
    // Se existe no vetor2, verifica se já não foi adicionado à interseção (evitar repetição)
    if (existeNoVetor2) {
        let jaExisteNaIntersecao = false;
        for (let k = 0; k < indiceIntersecao; k++) {
            if (intersecao[k] === elementoAtual) {
                jaExisteNaIntersecao = true;
                break;
            }
        }
        
        // Se for um elemento novo na interseção, adiciona
        if (!jaExisteNaIntersecao) {
            intersecao[indiceIntersecao] = elementoAtual;
            indiceIntersecao++;
        }
    }
}

alert("Resultado da Interseção:", intersecao);