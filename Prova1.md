# Prova — Estrutura de Dados (1º Bimestre) — Gabarito e Resolução

## Gabarito Oficial (Questões Objetivas)

| Questão | Alternativa Correta |
| :---: | :---: |
| **1** | **a** |
| **2** | **d** |
| **3** | **e** |
| **4** | **e** |
| **5** | **a** |
| **6** | **b** |
| **7** | **d** |
| **8** | **c** |

---

## Questões Objetivas (1 a 8)

### Questão 1 (0,5 ponto)
Em um aplicativo de player de música, o recurso de "Playlist" permite ao usuário avançar para a próxima música, retroceder para a música anterior e remover a música que está tocando no momento com máxima eficiência. Do ponto de vista da arquitetura de software, qual estrutura de dados dinâmica fornece a base mais adequada para implementar essa funcionalidade, garantindo complexidade $O(1)$ para a remoção da música atual?
* **a) Lista Duplamente Encadeada Dinâmica.**
* b) Lista Simplesmente Encadeada Dinâmica.
* c) Fila Estática Circular.
* d) Pilha Dinâmica.
* e) Tabela Hash com Endereçamento Aberto.

### Questão 2 (0,5 ponto)
Você está desenvolvendo a funcionalidade de "Desfazer" (Undo) e "Refazer" (Redo) de um editor de código-fonte. A modelagem padrão para este problema utiliza duas estruturas de dados. Assinale a alternativa que descreve corretamente as estruturas utilizadas e o comportamento do sistema quando o usuário desfaz uma ação e, em seguida, digita um novo texto:
* a) Utilizam-se duas Filas. Ao digitar um novo texto, ambas as filas são esvaziadas para economizar memória.
* b) Utiliza-se uma Lista Circular. Ao digitar um novo texto, o ponteiro de inserção simplesmente avança, mantendo o histórico de refazer intacto.
* c) Utilizam-se duas Pilhas (Pilha Undo e Pilha Redo). Ao digitar um novo texto, ele é empilhado na Pilha Redo, preservando o histórico futuro.
* **d) Utilizam-se duas Pilhas (Pilha Undo e Pilha Redo). Ao desfazer, a ação move da Pilha Undo para a Pilha Redo. Ao digitar um novo texto, a Pilha Redo é esvaziada.**
* e) Utiliza-se uma Tabela Hash mapeando timestamps para ações. Ao digitar um novo texto, o histórico anterior é indexado sequencialmente.

### Questão 3 (0,5 ponto)
Um sistema de roteamento web (API Gateway) precisa gerenciar o pico de requisições disparadas por clientes. Para evitar sobrecarga no servidor principal, o engenheiro de software implementou um buffer utilizando uma Fila Estática Circular de tamanho predefinido `N`. Quando o buffer está cheio, novas requisições são descartadas (HTTP 429 - Too Many Requests).
Considerando `inicio` e `fim` como índices do vetor, qual é a vantagem fundamental de usar a abordagem "Circular" em vez de uma Fila Estática linear simples neste contexto de sistema?
* a) A fila circular permite que os elementos sejam ordenados por prioridade em tempo $O(1)$.
* b) A fila circular previne a falha de segmentação (segmentation fault) ao acessar índices fora dos limites do vetor.
* c) A fila circular dobra automaticamente de tamanho (alocação dinâmica) sempre que o índice `fim` alcança o valor `N`.
* d) A fila circular permite transformar o buffer em uma estrutura LIFO sob condições de estresse da API.
* **e) A fila circular evita o deslocamento de todos os elementos ($O(N)$) a cada remoção ou o falso cenário de fila cheia quando há espaços vazios no início do vetor.**

### Questão 4 (0,5 ponto)
Ao desenvolver o motor de um navegador web (browser), a funcionalidade que avalia o aninhamento correto de tags HTML (ex: `<div><p></p></div>`) utiliza fortemente qual das seguintes estruturas de dados para validar sua corretude léxica e por quê?
* a) Fila, pois as tags devem ser fechadas na mesma ordem (FIFO) em que foram abertas.
* b) Lista Circular, pois as páginas web frequentemente possuem links cíclicos entre si.
* c) Tabela Hash, pois permite mapear cada tag de abertura diretamente para sua tag de fechamento em $O(1)$.
* d) Fila de Prioridade, pois tags como `<html>` têm prioridade de fechamento sobre tags como `<b>`.
* **e) Pilha, pois a última tag aberta deve ser obrigatoriamente a primeira a ser fechada (LIFO).**

### Questão 5 (0,5 ponto)
Um desenvolvedor implementou a função de inserção (`enqueue`) para uma Fila Estática Circular controlada por um vetor em C, com a intenção de sobregravar as posições assim que chegassem ao fim do vetor:
```c
#define MAX 5
int fila[MAX];
int inicio = 0, fim = 0, qtd = 0;

void enfileirar(int valor) {
    if (qtd == MAX) return;
    fila[fim++] = valor;
    if (fim > MAX) {
        fim = 0;
    }
    qtd++;
}
```
Considerando que os índices válidos do vetor vão de `0` a `4`, o que acontecerá após a quinta inserção (`fim` atingir o valor `5`)?
* **a) Ocorre uma falha lógica no limite: como a condição é `fim > MAX` (`5 > 5`, que é falso), o valor de `fim` não será zerado, causando acesso fora dos limites (buffer overflow) na próxima inserção.**
* b) A função funciona perfeitamente, garantindo a circularidade da fila de forma eficiente e segura.
* c) Ocorrerá um travamento do sistema operacional (deadlock) devido à modificação simultânea de variáveis globais.
* d) O operador `++` na linha `fila[fim++]` não altera o valor de `fim`, mantendo o ponteiro estacionado na posição `0`.
* e) O código lança uma exceção automática de `IndexOutOfBounds` inerente à linguagem C, protegendo o sistema.

### Questão 6 (0,5 ponto)
Um desenvolvedor implementou um cache usando uma Tabela Hash com Endereçamento Aberto (Tentativa Linear). Para a operação de remoção, ele escreveu o seguinte código em C:
```c
void removerCache(TabelaHash* tabela, int idUsuario) {
    int indice = idUsuario % tabela->capacidade;
    // Busca simplificada com tentativa linear
    while (tabela->baldes[indice] != NULL) {
        if (tabela->baldes[indice]->id == idUsuario) {
            free(tabela->baldes[indice]);
            tabela->baldes[indice] = NULL;
            return;
        }
        indice = (indice + 1) % tabela->capacidade;
    }
}
```
Ao analisar a arquitetura do sistema em produção, qual é o problema crítico causado por esta implementação de remoção no contexto de endereçamento aberto?
* a) Causa vazamento de memória (memory leak) porque a função `free` não limpa os campos internos da struct.
* **b) Interrompe prematuramente a cadeia de sondagem (problema do Tombstone), fazendo com que buscas futuras por outras chaves que colidiram anteriormente falhem incorretamente ao encontrar este `NULL`.**
* c) O aumento do agrupamento primário transformará a complexidade de todas as inserções futuras em estritamente $O(1)$.
* d) Aciona um re-hashing infinito, pois o valor `NULL` exige que o sistema operacional redimensione a tabela.
* e) Não há problemas; atribuir `NULL` ao ponteiro após o `free` é a técnica padrão, segura e recomendada para remoção em endereçamento aberto.

### Questão 7 (0,5 ponto)
Durante a manutenção de um sistema, você se depara com a seguinte função recursiva que recebe a cabeça de uma Lista Simplesmente Encadeada:
```c
void processar(No* no) {
    if (no == NULL) return;
    processar(no->prox);
    printf("%d ", no->valor);
}
```
Estruturalmente e computacionalmente, qual é a ação que esta função realiza e qual recurso subjacente ela utiliza para isso?
* a) Imprime os elementos da lista na ordem normal de inserção, iterando sequencialmente pela RAM.
* b) Apaga todos os nós recursivamente atuando como um Garbage Collector otimizado.
* c) Entra em um loop infinito, causando o travamento (stack overflow) imediato, independentemente do tamanho da lista.
* **d) Utiliza a Pilha de Chamadas (Call Stack) do sistema operacional para imprimir os elementos da lista em ordem inversa (do último para o primeiro).**
* e) Imprime apenas o valor do último nó da lista, ignorando completamente os nós anteriores durante o retorno.

### Questão 8 (0,5 ponto)
Ao revisar o código de um estagiário para a remoção do primeiro elemento de uma Lista Simplesmente Encadeada, você encontra a seguinte função:
```c
void removerPrimeiro(No* cabeca) {
    if (cabeca == NULL) return;
    No* temp = cabeca;
    cabeca = cabeca->prox;
    free(temp);
}
```
Qual é o comportamento prático desse código caso seja executado no programa principal chamando `removerPrimeiro(minhaLista);`?
* a) Remove corretamente o primeiro nó e atualiza o ponteiro `minhaLista` na função principal para o próximo elemento.
* b) A função `free(temp)` causará um erro de compilação, pois `temp` é apenas uma cópia superficial (shallow copy).
* **c) O ponteiro `minhaLista` no escopo da função principal não é atualizado (pois foi passado por valor), transformando-se em um "dangling pointer" que aponta para uma área de memória liberada.**
* d) Gera uma falha de segmentação imediata na linha `cabeca = cabeca->prox`, pois `cabeca` perdeu a referência.
* e) O nó não é realmente removido da RAM; apenas os dados internos são apagados, mantendo a estrutura conectada.

---

## Questões Discursivas (9 e 10) — Resolução Oficial

### Questão 9 (1,5 pontos)
Um desenvolvedor implementou uma Tabela Hash com Encadeamento Separado para armazenar usuários.
Considere a função de inserção abaixo:
```c
void inserir(TabelaHash* t, int chave) {
    int indice = chave % t->capacidade;
    No* novo = malloc(sizeof(No));
    novo->chave = chave;
    novo->prox = t->baldes[indice]->prox;
    t->baldes[indice] = novo;
}
```

* **A) (0,5 ponto)** Explique qual problema pode ocorrer ao inserir uma chave em um balde inicialmente vazio.
  * **Resposta Correta:** Quando o balde está inicialmente vazio, `t->baldes[indice]` aponta para `NULL`. Ao executar a linha `novo->prox = t->baldes[indice]->prox;`, o programa tenta desreferenciar um ponteiro nulo (`NULL->prox`), o que provoca um erro crítico em tempo de execução (**Segmentation Fault** / falha de segmentação) e encerra o programa abruptamente.

* **B) (0,5 ponto)** Considere que a tabela hash tenha capacidade `11` e que um balde já contém a lista: `[20, 31, 42]`. Descreva como a estrutura ficará após inserir a chave `53` utilizando o código acima.
  * **Resposta Correta:** Como $53 \pmod{11} = 9$ (mesmo índice de $20, 31$ e $42$), o código fará o seguinte:
    1. `novo->prox` receberá `t->baldes[9]->prox`, que aponta para o nó `31` (ignorando o nó `20`).
    2. `t->baldes[9]` passará a apontar para `novo` (`53`).
    3. **Resultado:** A lista encadeada passará a ser **`[53, 31, 42]`**. O antigo primeiro elemento (`20`) será perdido da lista, ficando inacessível na memória (causando **vazamento de memória / memory leak**).

* **C) (0,5 ponto)** Escreva o código corrigido mantendo a inserção no início da lista.
  * **Resposta Correta:**
    ```c
    void inserir(TabelaHash* t, int chave) {
        int indice = chave % t->capacidade;
        No* novo = (No*) malloc(sizeof(No));
        novo->chave = chave;
        novo->prox = t->baldes[indice]; // Aponta diretamente para a cabeça atual (ou NULL)
        t->baldes[indice] = novo;       // Atualiza a cabeça do balde para o novo nó
    }
    ```

---

### Questão 10 (1,5 pontos)
Sistemas modernos como processadores de e-mail operam com padrão Producer-Consumer. O sistema recebe tarefas e as coloca em uma "Fila de Tarefas". Processos trabalhadores (Workers) removem as tarefas dessa estrutura e as executam.

* **A) (0,4 ponto)** Defina em C a estrutura `struct Tarefa` e a estrutura de uma Fila Dinâmica (`struct NoFila` e `struct FilaTask`). Uma Tarefa deve possuir um `idTarefa` (inteiro) e um `tempoExecucao` em segundos (inteiro).
  * **Resposta Correta:**
    ```c
    typedef struct Tarefa {
        int idTarefa;
        int tempoExecucao;
    } Tarefa;

    typedef struct NoFila {
        Tarefa dado;
        struct NoFila* prox;
    } NoFila;

    typedef struct FilaTask {
        NoFila* inicio;
        NoFila* fim;
    } FilaTask;
    ```

* **B) (0,4 ponto)** Escreva em C as funções básicas para inicializar e despachar para essa infraestrutura:
  * `FilaTask* criarFilaTask();`
  * `void despacharTarefa(FilaTask* f, int id, int tempo);`
  * **Resposta Correta:**
    ```c
    FilaTask* criarFilaTask() {
        FilaTask* f = (FilaTask*) malloc(sizeof(FilaTask));
        if (f != NULL) {
            f->inicio = NULL;
            f->fim = NULL;
        }
        return f;
    }

    void despacharTarefa(FilaTask* f, int id, int tempo) {
        if (f == NULL) return;

        NoFila* novo = (NoFila*) malloc(sizeof(NoFila));
        if (novo == NULL) return;

        novo->dado.idTarefa = id;
        novo->dado.tempoExecucao = tempo;
        novo->prox = NULL;

        if (f->fim == NULL) { // Fila vazia
            f->inicio = novo;
        } else {
            f->fim->prox = novo;
        }
        f->fim = novo;
    }
    ```

* **C) (0,4 ponto)** O gerente solicitou uma métrica de monitoramento. Implemente a função `int tempoTotalPendente(FilaTask* f)` que retorna a soma do tempo de execução de todas as tarefas aguardando processamento.
  * **Resposta Correta:**
    ```c
    int tempoTotalPendente(FilaTask* f) {
        if (f == NULL || f->inicio == NULL) {
            return 0;
        }

        int soma = 0;
        NoFila* atual = f->inicio;
        while (atual != NULL) {
            soma += atual->dado.tempoExecucao;
            atual = atual->prox;
        }
        return soma;
    }
    ```

* **D) (0,3 ponto)** Considere que a API recebe um DDoS com 1 milhão de tarefas enfileiradas instantaneamente. Explique a vulnerabilidade da escolha da Fila Dinâmica neste cenário em comparação a uma Fila Estática Circular de tamanho máximo predefinido.
  * **Resposta Correta:** Como a **Fila Dinâmica** aloca memória dinamicamente na *Heap* (`malloc`) a cada nova tarefa sem um limite máximo predefinido, um pico massivo de requisições (DDoS) pode esgotar toda a memória RAM disponível do servidor (causando *Out of Memory / OOM Kill* ou travamento geral do sistema). Já na **Fila Estática Circular**, a memória é limitada a um tamanho máximo fixo (`MAX`); ao atingir a capacidade máxima, as requisições excedentes são simplesmente rejeitadas/descartadas (ex: erro HTTP 429), protegendo a estabilidade e a memória do servidor.