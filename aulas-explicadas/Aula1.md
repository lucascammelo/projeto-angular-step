# Aula 1: Introdução ao Angular (versão explicada)

> Versão didática da [Aula 1 do professor](../aulas-professor/aula1.md), já com os nomes e pastas **do seu projeto**.
> Branch: `aula1-angular` · Código em `src/app/aula1/`

---

## 1. A ideia em uma frase

O Angular é uma ferramenta para montar sites **em pedaços** chamados **componentes**. Cada pedaço tem o seu HTML, o seu CSS e a sua lógica. Depois você encaixa um pedaço dentro do outro, como peças de Lego.

---

## 2. Conceitos da aula

### Framework x Biblioteca

| | Framework (ex: Angular) | Biblioteca (ex: Lodash) |
|---|---|---|
| Quem manda | **o framework** diz como organizar e quando seu código roda | **você** chama a biblioteca quando quiser |
| Tamanho | estrutura completa | funções soltas |
| Analogia | uma **casa pré-fabricada**: a planta já vem pronta, você decora os cômodos | uma **caixa de ferramentas**: você pega a que precisar |

O Angular é um framework porque ele já define a estrutura de pastas, o jeito de criar componentes, a navegação entre páginas e a injeção de dependência (que você vê na aula 4).

### SPA: Single Page Application

Um site "tradicional" baixa uma **página nova inteira** a cada clique. Uma SPA baixa **uma página só** e depois troca apenas o pedaço que mudou.

```
Site tradicional:  clica → tela branca → página nova carrega do zero
SPA (Angular):     clica → só o conteúdo do meio muda, sem piscar
```

Resultado: mais rápido, e parece um aplicativo.

### Anatomia de um app Angular

| Peça | O que é | Em que aula aparece |
|---|---|---|
| **Components** | pedaços de tela | aula 1 em diante |
| **Routing** | troca de páginas pela URL | aula 4 |
| **Services** | lógica e dados compartilhados (ex: buscar na API) | aula 5 |
| **Modules** | jeito antigo de agrupar coisas (hoje quase não se usa) | — |

---

## 3. O que é um componente

Todo componente tem **4 arquivos** com o mesmo nome:

```
exemplo/
├── exemplo.ts       ← LÓGICA: variáveis e funções (o "cérebro")
├── exemplo.html     ← TEMPLATE: o que aparece na tela (o "corpo")
├── exemplo.css      ← ESTILO: cores, tamanhos (a "roupa")
└── exemplo.spec.ts  ← TESTES (pode ignorar por enquanto)
```

E o `.ts` amarra tudo com o `@Component`:

```ts
@Component({
  selector: 'app-exemplo',       // o NOME DA TAG: é assim que você usa ele → <app-exemplo>
  imports: [],                   // outros componentes/recursos que o HTML dele usa
  templateUrl: './exemplo.html', // qual arquivo é o HTML
  styleUrl: './exemplo.css',     // qual arquivo é o CSS
})
export class Exemplo { ... }     // a classe com a lógica
```

O componente que já vem no projeto se chama **`App`** (`app.ts` + `app.html`). Ele é o **componente raiz**, o primeiro a aparecer na tela. Todos os outros ficam dentro dele.

---

## 4. Passo a passo

### Passo 0: repositório e branch

Crie o repositório `projeto-angular-step` no GitHub e uma branch `aula1-angular`. Depois, no terminal:

```bash
git clone https://github.com/SEU-USUARIO/projeto-angular-step.git
cd projeto-angular-step
git fetch
git checkout -b aula1-angular   # cria a branch e já entra nela
```

> **Branch** = uma "cópia paralela" do projeto. Cada aula fica na sua, então dá para voltar e ver como estava.

### Passo 1: instalar o Angular CLI

```bash
npm install -g @angular/cli   # -g = global: instala uma vez para o computador todo
```

O **CLI** é o programa `ng`, que você usa no terminal para criar projeto, criar componente, rodar o site etc.

### Passo 2: criar o projeto

```bash
ng new minha-aplicacao-angular
```

### Passo 3: rodar o projeto

```bash
cd minha-aplicacao-angular
ng serve        # ou "ng s", que é a forma curta
```

Abra `http://localhost:4200`. Toda vez que você salvar um arquivo, a página **atualiza sozinha**.

> Para parar o `ng serve`: `Ctrl + C` no terminal.

### Passo 4: criar o primeiro componente

```bash
ng g c aula1/exemplo     # g = generate, c = component
```

Isso cria a pasta `src/app/aula1/exemplo/` com os 4 arquivos.

```ts
// aula1/exemplo/exemplo.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-exemplo',
  imports: [],
  templateUrl: './exemplo.html',
  styleUrl: './exemplo.css',
})
export class Exemplo {
  // Uma variável: o HTML consegue ler ela.
  nome = 'Fabio';

  // Uma função: o HTML consegue chamar ela.
  // "this.nome" = a variável nome DESTA classe.
  mudarNome() {
    this.nome = 'Angular Dev';
  }
}
```

```html
<!-- aula1/exemplo/exemplo.html -->

<!-- {{ }} = INTERPOLAÇÃO: mostra o valor de uma variável do .ts -->
<h1>{{ nome }}</h1>

<!-- (click) = EVENTO: quando clicar, chama a função do .ts -->
<button (click)="mudarNome()">Alterar</button>
```

**O que acontece:** a tela mostra "Fabio". Quando você clica, `mudarNome()` troca a variável, e o Angular **atualiza a tela sozinho** para "Angular Dev". Você não mexe no HTML na mão (no JavaScript puro você teria que usar `document.querySelector`).

### Passo 5: colocar o componente na tela

Criar o componente não basta: ele precisa ser **encaixado** em algum lugar. Vamos colocar ele dentro do `App`.

```ts
// app.ts
import { Component } from '@angular/core';
import { Exemplo } from './aula1/exemplo/exemplo';   // 1. importa o arquivo

@Component({
  selector: 'app-root',
  imports: [Exemplo],                               // 2. avisa o App que vai usar
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
```

```html
<!-- app.html -->
<!-- 3. usa a tag (o "selector" do componente) -->
<app-exemplo></app-exemplo>
```

> 🔑 **Os 3 passos para usar um componente dentro de outro:**
> 1. `import { Exemplo } from '...'` no topo do `.ts`
> 2. colocar `Exemplo` dentro de `imports: [ ]`
> 3. escrever a tag `<app-exemplo>` no `.html`
>
> Esqueceu o 2º? Erro: `'app-exemplo' is not a known element`.

**Hierarquia de componentes:** o `App` (pai) tem o `Exemplo` (filho) dentro dele. O `Exemplo` também poderia ter outros filhos, e assim por diante, como uma árvore:

```
App
└── Exemplo
```

### Passo 6: salvar no Git

```bash
git add .                                   # marca todos os arquivos alterados
git commit -m "aula 1 angular fundamentos"  # salva uma "foto" com essa descrição
git push                                    # envia para o GitHub
```

---

## 5. Exemplo extra do professor: pai e filho conversando (`@Input` e `@Output`)

O professor mostrou como um componente **pai** manda dados para o **filho**, e como o filho **avisa** o pai.

```
App (pai)
 │  ── texto "clique aqui" ──▶   (@Input: pai → filho)
 ▼
Botao (filho)
 │  ◀── "Olá Pai" ──            (@Output: filho → pai)
```

**Analogia:** `@Input` é o pai **entregando um bilhete** ao filho. `@Output` é o filho **tocando uma campainha** para chamar o pai, e junto com o toque vai uma mensagem.

```ts
// aula1/botao/botao.ts (FILHO)
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-botao',
  imports: [],
  templateUrl: './botao.html',
  styleUrl: './botao.css',
})
export class Botao {
  // @Input = este valor VEM DE FORA (o pai preenche).
  @Input() texto: string = '';

  // @Output = um "aviso" que o filho pode disparar para o pai.
  // EventEmitter<string> = o aviso carrega um texto junto.
  @Output() mensagemEnviada = new EventEmitter<string>();

  enviarMensagem() {
    // .emit(...) = dispara o aviso, mandando 'Olá Pai'
    this.mensagemEnviada.emit('Olá Pai');
  }
}
```

```html
<!-- aula1/botao/botao.html -->
<!-- mostra o texto que o pai mandou; ao clicar, dispara o aviso -->
<button (click)="enviarMensagem()">{{ texto }}</button>
```

```html
<!-- app.html (PAI) -->
<app-botao
  [texto]="'clique aqui'"
  (mensagemEnviada)="receberMensagem($event)">
</app-botao>
<!--
  [texto]="..."            → manda um valor PARA o @Input do filho
                              (as aspas simples dentro das duplas = é um texto, não uma variável)
  (mensagemEnviada)="..."  → quando o filho disparar o @Output, roda isto
  $event                   → é o que veio no .emit(), ou seja, 'Olá Pai'
-->
```

```ts
// app.ts (PAI)
import { Botao } from './aula1/botao/botao';

@Component({
  selector: 'app-root',
  imports: [Botao],
  ...
})
export class App {
  // recebe o que o filho mandou no .emit()
  receberMensagem(msg: string) {
    alert('Mensagem recebida do componente filho: ' + msg);
  }
}
```

**Repare no padrão dos símbolos:**

| Símbolo | Direção | Exemplo |
|---|---|---|
| `[ ]` colchetes | dado **entra** no elemento | `[texto]="..."` |
| `( )` parênteses | evento **sai** do elemento | `(click)="..."`, `(mensagemEnviada)="..."` |

Esse padrão continua valendo na aula 3.

---

## 6. Erros comuns

| Erro / sintoma | Causa | Solução |
|---|---|---|
| `'app-exemplo' is not a known element` | componente não está no `imports: [ ]` de quem usa | adicionar no `imports` |
| `Cannot find module './exemplo/exemplo'` | caminho do import errado (ex: esqueceu o `aula1/`) | conferir a pasta: `'./aula1/exemplo/exemplo'` |
| Componente criado mas não aparece | faltou colocar a tag `<app-...>` no HTML do pai | adicionar a tag |
| `ng: command not found` | Angular CLI não instalado | `npm install -g @angular/cli` |
| `fatal: not a git repository` | rodou o git fora da pasta do projeto | `cd` para `projeto-angular-step` |

---

## 7. Cola rápida

```
ng new nome          → cria projeto
ng serve / ng s      → roda em localhost:4200
ng g c pasta/nome    → cria componente
{{ variavel }}       → mostra valor na tela
(click)="funcao()"   → chama função ao clicar
@Input()             → pai manda dado para o filho   → [prop]="valor"
@Output() + emit()   → filho avisa o pai             → (evento)="funcao($event)"
```

## 8. Dever de casa

Criar o componente `painel-adm`. Ele **vai crescer nas próximas aulas** (lista de usuários na aula 2, pipes na aula 3, rota na aula 4). Por isso fica fora das pastas `aulaN`:

```bash
ng g c painel-adm
```

```ts
// painel-adm/painel-adm.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-painel-adm',
  imports: [],
  templateUrl: './painel-adm.html',
  styleUrl: './painel-adm.css',
})
export class PainelAdm {}
```
