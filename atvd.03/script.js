// Simulação de dados de 9 pessoas
const nomesPessoas = ["João", "Maria", "Pedro", "Lucas", "Carla", "Marcos", "Ana", "Luiza", "Rafael"];
const idades = [15, 22, 12, 18, 30, 16, 45, 14, 19];

alert("Pessoas menores de idade:");
for (let i = 0; i < 9; i++) {
    if (idades[i] < 18) {
        alert(`Nome: ${nomesPessoas[i]} - Idade: ${idades[i]}`);
    }
}