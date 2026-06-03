// Simulação da leitura de 7 nomes
const nomes = ["Ana", "Bruno", "Carlos", "Diana", "Eduardo", "Fernanda", "Gabriel"];
const resultadoInverso = [];
let indiceInverso = 0;

// Lendo e invertendo manualmente
for (let i = nomes.length - 1; i >= 0; i--) {
    resultadoInverso[indiceInverso] = nomes[i];
    indiceInverso++;
}

alert("Nomes na ordem inversa:");
for (let i = 0; i < resultadoInverso.length; i++) {
    alert(resultadoInverso[i]);
}