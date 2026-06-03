# Funções sem Array - Atividades em JavaScript

Este repositório contém 4 atividades de programação em **JavaScript** que exploram o uso de vetores sem utilizar funções nativas de arrays (como `map()`, `filter()`, `reduce()`, etc).

Todas as atividades foram desenvolvidas com **HTML interativo** e **JavaScript puro**, permitindo entrada de dados do usuário e exibição de resultados na interface.

---

## 📋 Atividades

### **Atividade 01 - Nomes em Ordem Inversa**
**Arquivo:** `atvd.01/`

**Objetivo:** Ler 7 nomes de pessoas e exibir uma listagem com todos os nomes na ordem inversa daquela em que foram informados.

**Características:**
- Entrada interativa de 7 nomes através de campos de texto
- Processamento manual do vetor (sem usar `.reverse()`)
- Exibição formatada dos nomes em ordem inversa

**Como usar:**
1. Abra `atvd.01/index.html` no navegador
2. Preencha os 7 nomes nos campos de entrada
3. Clique em "Processar Nomes"
4. Veja o resultado em ordem inversa

**Exemplo:**
```
Entrada: Ana, Bruno, Carlos, Diana, Eduardo, Fernanda, Gabriel
Resultado:
1. Gabriel
2. Fernanda
3. Eduardo
4. Diana
5. Carlos
6. Bruno
7. Ana
```

---

### **Atividade 02 - Valores Acima da Média**
**Arquivo:** `atvd.02/`

**Objetivo:** Ler um vetor com 8 números reais, calcular a média dos valores armazenados e exibir os valores do vetor que estão acima da média.

**Características:**
- Entrada interativa de 8 números reais
- Cálculo da média sem usar `.reduce()`
- Filtragem manual de valores acima da média
- Exibição formatada com 2 casas decimais

**Como usar:**
1. Abra `atvd.02/index.html` no navegador
2. Preencha os 8 números nos campos de entrada
3. Clique em "Calcular Média e Valores"
4. Veja a média e os valores acima dela

**Exemplo:**
```
Entrada: 5.5, 7.2, 3.0, 8.4, 6.1, 4.9, 9.0, 2.5
Média: 6.07

Valores acima da média:
1. 7.20
2. 8.40
3. 9.00
```

---

### **Atividade 03 - Pessoas Menores de Idade**
**Arquivo:** `atvd.03/`

**Objetivo:** Ler o nome e a idade de 9 pessoas e exibir uma listagem contendo apenas os dados das pessoas menores de idade (nome e idade).

**Características:**
- Entrada interativa de nome e idade para 9 pessoas
- Dois vetores relacionados (nomes e idades)
- Filtragem manual de menores de idade
- Interface organizada com campos agrupados por pessoa

**Como usar:**
1. Abra `atvd.03/index.html` no navegador
2. Preencha nome e idade para cada uma das 9 pessoas
3. Clique em "Processar Menores de Idade"
4. Veja apenas os dados das pessoas com idade < 18

**Exemplo:**
```
Entrada:
- João, 15 anos
- Maria, 22 anos
- Pedro, 12 anos
- Lucas, 18 anos

Resultado (menores de idade):
1. Nome: João - Idade: 15
2. Nome: Pedro - Idade: 12
```

---

### **Atividade 04 - Interseção de Vetores**
**Arquivo:** `atvd.04/`

**Objetivo:** Ler dois vetores de 5 elementos cada e criar um terceiro vetor que contenha apenas os elementos que estão em ambos os vetores (interseção, sem repetição).

**Características:**
- Entrada de dois vetores com 5 elementos cada
- Busca de elementos comuns entre os vetores
- Remoção automática de repetições
- Suporta entrada com vírgula ou espaço como separador

**Como usar:**
1. Abra `atvd.04/index.html` no navegador
2. Digite 5 números no "Vetor 1" (separados por vírgula ou espaço)
3. Digite 5 números no "Vetor 2" (separados por vírgula ou espaço)
4. Clique em "Calcular Interseção"
5. Veja os elementos comuns aos dois vetores

**Exemplo:**
```
Vetor 1: [1, 2, 3, 4, 5]
Vetor 2: [3, 4, 5, 6, 7]

Interseção (sem repetição):
[3, 4, 5]
```

---

## 🔧 Tecnologias Utilizadas

- **HTML5** - Estrutura e interface
- **CSS3** - Estilização moderna e responsiva
- **JavaScript Puro** - Processamento de dados sem bibliotecas externas

---

## 📝 Notas Importantes

✅ **Sem funções de array:** Todas as atividades utilizam apenas loops `for` tradicionais, respeitando a restrição de não usar funções nativas de arrays como:
- `map()`
- `filter()`
- `reduce()`
- `forEach()`
- `reverse()`
- etc.

✅ **Validação de entrada:** Cada programa valida a entrada do usuário antes de processar

✅ **Interface amigável:** Todos os programas possuem uma interface web interativa

✅ **Código limpo:** Código bem comentado e fácil de entender

---

## 📂 Estrutura do Repositório

```
fun-oessemarray/
├── README.md
├── atvd.01/
│   ├── index.html
│   └── script.js
├── atvd.02/
│   ├── index.html
│   └── script.js
├── atvd.03/
│   ├── index.html
│   └── script.js
└── atvd.04/
    ├── index.html
    └── script.js
```

---

## 🚀 Como Executar

1. Clone este repositório
2. Navegue até a pasta desejada (ex: `atvd.01/`)
3. Abra o arquivo `index.html` no seu navegador
4. Preencha os dados conforme solicitado
5. Clique no botão para processar

---

## 👨‍💻 Autor

Desenvolvido como exercício educacional em **JavaScript** focado em manipulação de vetores sem uso de funções de array.

---

## 📄 Licença

Livre para uso educacional.