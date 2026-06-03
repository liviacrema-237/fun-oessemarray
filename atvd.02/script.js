// Simulação de 8 números reais
const numeros = [5.5, 7.2, 3.0, 8.4, 6.1, 4.9, 9.0, 2.5];

let soma = 0;
for (let i = 0; i < numeros.length; i++) {
    soma += numeros[i];
}

const media = soma / numeros.length;
alert(`Média: ${media.toFixed(2)}`);
alert("Valores acima da média:");

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > media) {
        alert(numeros[i]);
    }
}