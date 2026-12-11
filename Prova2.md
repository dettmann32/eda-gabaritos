# Prova — Estruturas de Dados (Gabarito e Resolução)

## Gabarito Oficial (Questões Objetivas)

| Questão | Alternativa Correta |
| :---: | :---: |
| **1** | **c** |
| **2** | **b** |
| **3** | **b** |
| **4** | **b** |
| **5** | **d** |
| **6** | **a** |
| **7** | **a** |
| **8** | **c** |

---

## Questões Objetivas (1 a 8)

### Questão 1 (0,5 ponto)
Considere que a raiz de uma árvore binária está no nível 0 e que possui altura igual a 5. Assinale a alternativa que contém o número máximo de nós que ela pode possuir.

* a) 31 nós.
* b) 32 nós.
* **c) 63 nós.**
* d) 64 nós.

### Questão 2 (0,5 ponto)
Considere os percursos abaixo de uma árvore binária cujos valores são distintos e analise as afirmações.

* Pré-ordem: A, B, D, E, C, F
* Em ordem: D, B, E, A, C, F

I. O nó A é a raiz da árvore.
II. Os nós D e E são, respectivamente, os filhos esquerdo e direito de B.
III. O nó F é filho esquerdo de C.
IV. O percurso pós-ordem da árvore é D, E, B, F, C, A.

É correto apenas o que se afirma em:

* a) I e III.
* **b) I, II e IV.**
* c) II, III e IV.
* d) I, II e III.

### Questão 3 (0,5 ponto)
Analise as afirmações sobre uma Árvore Binária de Busca (ABB).
I. As chaves da subárvore esquerda de um nó são menores que a chave desse nó.
II. As chaves da subárvore direita de um nó são maiores que a chave desse nó.
III. O percurso em ordem produz as chaves em ordem crescente.
IV. O percurso pré-ordem sempre produz as chaves em ordem crescente.

É correto apenas o que se afirma em:

* a) I e II.
* **b) I, II e III.**
* c) I, III e IV.
* d) II, III e IV.

### Questão 4 (0,5 ponto)
Considere a seguinte Árvore Binária de Busca:

```
        50
       /  \
     30    75
    /  \  /  \
   20  40 60  90
      /    \
     35     65
```

Deseja-se remover o nó de valor 50, utilizando o sucessor em ordem para realizar a substituição. Qual procedimento mantém corretamente as propriedades da ABB?

* a) Substituir 50 por 40 e ligar 35 como filho direito de 30.
* **b) Substituir 50 por 60, remover o nó que originalmente continha 60 e ligar 65 como filho esquerdo de 75.**
* c) Substituir 50 por 65 e remover toda a antiga subárvore direita de 60.
* d) Substituir 50 por 75 e ligar 60 como filho direito de 40.

### Questão 5 (0,5 ponto)
Uma aplicação insere, nesta ordem, os valores abaixo em uma árvore AVL inicialmente vazia:
`50, 30, 70, 20, 40, 35`
Considerando a árvore após a inserção do 35 e que $FB(n) = h(\text{subárvore esquerda}) - h(\text{subárvore direita})$, avalie as afirmações abaixo.
I. O primeiro nó desbalanceado no caminho entre 35 e a raiz é o nó 50.
II. O nó 50 apresenta fator de balanceamento +2.
III. A inserção caracteriza um caso LR.
IV. A correção exige uma rotação à esquerda em 30, seguida de uma rotação à direita em 50.

É correto o que se afirma em:

* a) I e II, apenas.
* b) III e IV, apenas.
* c) I, II e III, apenas.
* **d) I, II, III e IV.**

### Questão 6 (0,5 ponto)
Considere o vetor ordenado:
`[4, 9, 15, 21, 28, 34, 42, 57, 63, 71, 86]`
Deseja-se procurar o valor 34 utilizando busca binária. Em cada iteração, considere $\text{meio} = \text{piso}((\text{início} + \text{fim}) / 2)$. A sequência de valores examinados pelo algoritmo é:

* **a) 34.**
* b) 28, 42 e 34.
* c) 34, 28 e 42.
* d) 28, 57, 42 e 34.

### Questão 7 (0,5 ponto)
Considere a árvore AVL:

```
        50
       /  \
     30    70
    /  \  /  \
   20  40 60  80
  /
 10
```

Após a remoção do nó 40, analise as asserções:
I. O nó 30 torna-se desbalanceado, e o equilíbrio da árvore pode ser restaurado por uma rotação simples à direita no nó 30.
**PORQUE**
II. Após a remoção, o nó 30 apresenta fator de balanceamento +2, e o nó 20 apresenta fator de balanceamento +1, caracterizando um caso LL.

Assinale a alternativa correta:

* **a) As asserções I e II são verdadeiras, e a II justifica corretamente a I.**
* b) As asserções I e II são verdadeiras, mas a II não justifica corretamente a I.
* c) A asserção I é verdadeira, e a II é falsa.
* d) A asserção I é falsa, e a II é verdadeira.

### Questão 8 (0,5 ponto)
Analise as afirmações sobre algoritmos de ordenação.
I. O Bubble Sort compara elementos adjacentes e pode realizar trocas quando estão fora de ordem.
II. O Selection Sort tradicional seleciona o menor elemento da parte não ordenada e o posiciona na parte ordenada.
III. O Insertion Sort constrói gradualmente uma região ordenada do vetor.
IV. O Merge Sort possui complexidade de pior caso $O(n^2)$.

É correto apenas o que se afirma em:

* a) I e II.
* b) II, III e IV.
* **c) I, II e III.**
* d) I, III e IV.

---

## Questões Discursivas (9 a 11) — Resolução Oficial

### Questão 9 (1,5 ponto)
Considere a seguinte árvore AVL:

```
          50
         /  \
       30    70
      /  \  /  \
     20  40 60  80
    /      /  \ / \
   10     55 65 75 90
                     \
                     100
```

* **a) (0,2 ponto)** Após remover o nó 40, calcule o fator de balanceamento dos nós relevantes para o rebalanceamento.
* **b) (0,3 ponto)** Identifique o caso de desbalanceamento do primeiro nó desbalanceado e indique a rotação necessária para restaurar a propriedade AVL.
* **c) (1,0 ponto)** Realize o balanceamento da árvore. Redesenhe a árvore toda vez fizer uma operação de rotação, indicando a rotação realizada.

#### Resposta Correta:

* **a) Fator de balanceamento dos nós relevantes (do nó removido até a raiz):**
  * **Nó 10:** $FB = 0 - 0 = 0$
  * **Nó 20:** $FB = 1 - 0 = +1$
  * **Nó 30:** $FB = 2 - 0 = +2$ *(primeiro nó desbalanceado)*
  * **Nó 50:** $FB = 3 - 4 = -1$ *(antes da rotação no nó 30)*

* **b) Caso de desbalanceamento e rotação:**
  * O primeiro nó desbalanceado é o **nó 30** ($FB = +2$), e seu filho à esquerda (**nó 20**) possui $FB = +1$. Isso caracteriza um **Caso LL (Esquerda-Esquerda)**.
  * A operação necessária é uma **Rotação Simples à Direita (RSD) no nó 30**.

* **c) Passo a passo do balanceamento:**

  **1ª Operação — Rotação Simples à Direita (RSD) no nó 30:**
  Ao rotacionar o nó 30 à direita, o nó 20 assume seu lugar, com 10 à esquerda e 30 à direita. Com a redução de altura na subárvore esquerda, o nó 50 passa a ter $FB = 2 - 4 = -2$, exigindo uma nova rotação (Caso RR no nó 50).

  ```
            50 (FB = -2)
           /  \
         20    70 (FB = -1)
        /  \  /  \
       10  30 60  80
             / \  / \
            55 65 75 90
                       \
                       100
  ```

  **2ª Operação — Rotação Simples à Esquerda (RSE) no nó 50:**
  Como o nó 50 ficou com $FB = -2$ e seu filho à direita (70) possui $FB = -1$, aplica-se uma **Rotação Simples à Esquerda (RSE) no nó 50**. O nó 70 torna-se a nova raiz, e sua antiga subárvore esquerda (nó 60) passa a ser a subárvore direita do nó 50.

  ```
               70 (FB = 0)
             /    \
           50      80 (FB = -1)
          /  \    /  \
        20    60 75   90
       / \   / \        \
      10 30 55 65       100
  ```

---

### Questão 10 (1,5 ponto)
Considere o vetor:
`V = [31, 12, 44, 5, 27, 19, 38, 16]`
O vetor deve ser ordenado pelo Merge Sort e, em seguida, consultado por meio de busca binária. Considere que a primeira posição do vetor possui índice 0.

* **A) (1,0 ponto)** Apresente as divisões recursivas até a obtenção de subvetores unitários, cada operação de intercalação, os subvetores produzidos em cada etapa e o vetor final ordenado.
* **B) (0,5 ponto)** No vetor ordenado, procure o valor 31. Em cada iteração, informe os índices início, fim e meio, o valor armazenado na posição meio, a comparação realizada e o intervalo descartado.

#### Resposta Correta:

* **A) Merge Sort (Divisões e Intercalações):**

  **1. Divisões recursivas:**
  * **Nível 0:** `[31, 12, 44, 5, 27, 19, 38, 16]`
  * **Nível 1:** `[31, 12, 44, 5]` e `[27, 19, 38, 16]`
  * **Nível 2:** `[31, 12]`, `[44, 5]`, `[27, 19]` e `[38, 16]`
  * **Nível 3 (unitários):** `[31]`, `[12]`, `[44]`, `[5]`, `[27]`, `[19]`, `[38]`, `[16]`

  **2. Operações de intercalação (Merge):**
  * **Etapa 1 (pares):**
    * Intercala `[31]` e `[12]` $\rightarrow$ `[12, 31]`
    * Intercala `[44]` e `[5]` $\rightarrow$ `[5, 44]`
    * Intercala `[27]` e `[19]` $\rightarrow$ `[19, 27]`
    * Intercala `[38]` e `[16]` $\rightarrow$ `[16, 38]`
  * **Etapa 2 (quartetos):**
    * Intercala `[12, 31]` e `[5, 44]` $\rightarrow$ `[5, 12, 31, 44]`
    * Intercala `[19, 27]` e `[16, 38]` $\rightarrow$ `[16, 19, 27, 38]`
  * **Etapa 3 (vetor final ordenado):**
    * Intercala `[5, 12, 31, 44]` e `[16, 19, 27, 38]` $\rightarrow$ **`[5, 12, 16, 19, 27, 31, 38, 44]`**

* **B) Busca Binária pelo valor `31`:**
  Vetor ordenado: `[5, 12, 16, 19, 27, 31, 38, 44]` (índices de `0` a `7`)

  * **1ª Iteração:**
    * **Índices:** `início = 0`, `fim = 7`, `meio = piso((0 + 7) / 2) = 3`
    * **Valor na posição meio:** `V[3] = 19`
    * **Comparação:** `31 > 19` (o alvo é maior que o elemento central)
    * **Intervalo descartado:** Metade esquerda, índices `0` a `3` (`[5, 12, 16, 19]`)

  * **2ª Iteração:**
    * **Índices:** `início = 4`, `fim = 7`, `meio = piso((4 + 7) / 2) = 5`
    * **Valor na posição meio:** `V[5] = 31`
    * **Comparação:** `31 == 31` (valor encontrado na posição 5)
    * **Intervalo descartado:** Nenhum (a busca encerra com sucesso)

---

### Questão 11 (1,0 ponto extra)
Considere a estrutura:

```c
typedef struct No {
    int valor;
    struct No *esq;
    struct No *dir;
} No;
```

Implemente a função:

```c
int ehABB(No *raiz);
```

A função deve retornar 1 se a árvore for uma Árvore Binária de Busca e 0, caso contrário. Se precisar, considere que as funções `int menorValor(No *raiz)` e `int maiorValor(No *raiz)` estão implementadas. Elas retornam o menor e o maior valor de uma árvore binária de busca não vazia, respectivamente.

#### Resposta Correta:

```c
int ehABB(No *raiz) {
    // Uma árvore vazia é considerada uma ABB válida
    if (raiz == NULL) {
        return 1;
    }

    // Verifica se o maior valor da subárvore esquerda é maior ou igual à raiz
    if (raiz->esq != NULL && maiorValor(raiz->esq) >= raiz->valor) {
        return 0;
    }

    // Verifica se o menor valor da subárvore direita é menor ou igual à raiz
    if (raiz->dir != NULL && menorValor(raiz->dir) <= raiz->valor) {
        return 0;
    }

    // Verifica recursivamente se as subárvores esquerda e direita também são ABBs
    return ehABB(raiz->esq) && ehABB(raiz->dir);
}
```